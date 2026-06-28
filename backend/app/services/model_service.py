import io
import base64
import random
import numpy as np
from PIL import Image
from typing import Tuple, List

from app.core.diseases import DISEASE_CLASSES, get_treatment

# Try importing torch — falls back to mock mode if not installed
try:
    import torch
    import torch.nn as nn
    from torchvision import models, transforms
    TORCH_AVAILABLE = True
except ImportError:
    TORCH_AVAILABLE = False

MODEL_PATH = "model/plant_disease_model.pth"
IMG_SIZE = 224

# ImageNet normalization
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD  = [0.229, 0.224, 0.225]


class ModelService:
    def __init__(self):
        self.model = None
        self.device = None
        self.transform = None
        self._load_model()

    def _load_model(self):
        if not TORCH_AVAILABLE:
            print("PyTorch not available — running in mock mode")
            return

        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.transform = transforms.Compose([
            transforms.Resize((IMG_SIZE, IMG_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
        ])

        try:
            model = models.efficientnet_b3(pretrained=False)
            num_features = model.classifier[1].in_features
            model.classifier[1] = nn.Linear(num_features, len(DISEASE_CLASSES))
            model.load_state_dict(torch.load(MODEL_PATH, map_location=self.device))
            model.eval()
            self.model = model.to(self.device)
            print(f"Model loaded on {self.device}")
        except FileNotFoundError:
            print(f"Model file not found at {MODEL_PATH} — running in mock mode")

    def _generate_mock_heatmap(self, img: Image.Image) -> str:
        """Generate a fake heatmap overlay for demo purposes."""
        width, height = img.size
        heatmap = np.zeros((height, width, 4), dtype=np.uint8)

        # Create a soft circular hotspot in the center-ish area
        cx = width  // 2 + random.randint(-width  // 6, width  // 6)
        cy = height // 2 + random.randint(-height // 6, height // 6)
        radius = min(width, height) // 3

        for y in range(height):
            for x in range(width):
                dist = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
                if dist < radius:
                    intensity = int(255 * (1 - dist / radius) ** 2)
                    heatmap[y, x] = [255, intensity // 2, 0, intensity]

        heatmap_img = Image.fromarray(heatmap, mode="RGBA")
        base_rgba  = img.convert("RGBA").resize((width, height))
        blended    = Image.alpha_composite(base_rgba, heatmap_img)

        buf = io.BytesIO()
        blended.save(buf, format="PNG")
        return base64.b64encode(buf.getvalue()).decode("utf-8")

    def _generate_gradcam(self, img: Image.Image, tensor) -> str:
        """Real Grad-CAM using the last conv block of EfficientNet-B3."""
        import torch.nn.functional as F
        import cv2

        gradients, activations = [], []

        def fwd_hook(_, __, output): activations.append(output)
        def bwd_hook(_, __, grad_output): gradients.append(grad_output[0])

        target_layer = self.model.features[-1]
        fh = target_layer.register_forward_hook(fwd_hook)
        bh = target_layer.register_full_backward_hook(bwd_hook)

        output = self.model(tensor)
        pred_class = output.argmax(dim=1).item()
        self.model.zero_grad()
        output[0, pred_class].backward()

        fh.remove()
        bh.remove()

        grads  = gradients[0].squeeze(0)          # [C, H, W]
        acts   = activations[0].squeeze(0)         # [C, H, W]
        weights = grads.mean(dim=(1, 2))           # [C]
        cam    = (weights[:, None, None] * acts).sum(0)
        cam    = F.relu(cam)
        cam    = cam.detach().cpu().numpy()
        cam    = (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)

        orig_w, orig_h = img.size
        cam_resized = cv2.resize(cam, (orig_w, orig_h))
        heatmap_color = cv2.applyColorMap(
            (cam_resized * 255).astype(np.uint8), cv2.COLORMAP_JET
        )
        heatmap_rgb = cv2.cvtColor(heatmap_color, cv2.COLOR_BGR2RGB)
        heatmap_pil = Image.fromarray(heatmap_rgb).convert("RGBA")
        heatmap_pil.putalpha(Image.fromarray((cam_resized * 180).astype(np.uint8)))

        base_rgba = img.convert("RGBA")
        blended   = Image.alpha_composite(base_rgba, heatmap_pil)

        buf = io.BytesIO()
        blended.save(buf, format="PNG")
        return base64.b64encode(buf.getvalue()).decode("utf-8")

    def predict(self, image_bytes: bytes) -> dict:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        # ── Mock mode ──────────────────────────────────────────────
        if self.model is None:
            mock_classes = [
                "Tomato___Early_blight",
                "Tomato___Late_blight",
                "Potato___Early_blight",
                "Apple___Apple_scab",
                "Tomato___healthy",
                "Corn_(maize)___Common_rust_",
            ]
            predicted_class = random.choice(mock_classes)
            confidence      = round(random.uniform(0.78, 0.97), 3)
            top_predictions = [
                {"class": predicted_class,          "confidence": confidence},
                {"class": random.choice(DISEASE_CLASSES), "confidence": round(random.uniform(0.01, 0.15), 3)},
                {"class": random.choice(DISEASE_CLASSES), "confidence": round(random.uniform(0.01, 0.08), 3)},
            ]
            heatmap_b64 = self._generate_mock_heatmap(img)
            treatment   = get_treatment(predicted_class)
            return {
                "predicted_class": predicted_class,
                "confidence":       confidence,
                "top_predictions":  top_predictions,
                "heatmap_image":    heatmap_b64,
                "treatment":        treatment,
                "mode":             "demo",
            }

        # ── Real model ─────────────────────────────────────────────
        tensor = self.transform(img).unsqueeze(0).to(self.device)

        with torch.no_grad():
            output     = self.model(tensor)
            probs      = torch.softmax(output, dim=1)[0]
            top3_probs, top3_idx = torch.topk(probs, 3)

        predicted_class = DISEASE_CLASSES[top3_idx[0].item()]
        confidence      = round(top3_probs[0].item(), 3)

        top_predictions = [
            {
                "class":      DISEASE_CLASSES[idx.item()],
                "confidence": round(prob.item(), 3),
            }
            for prob, idx in zip(top3_probs, top3_idx)
        ]

        heatmap_b64 = self._generate_gradcam(img, tensor)
        treatment   = get_treatment(predicted_class)

        return {
            "predicted_class": predicted_class,
            "confidence":       confidence,
            "top_predictions":  top_predictions,
            "heatmap_image":    heatmap_b64,
            "treatment":        treatment,
            "mode":             "ai",
        }


# Singleton
model_service = ModelService()
