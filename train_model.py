"""
train_model.py — Train EfficientNet-B3 on PlantVillage dataset
=================================================================
Steps:
  1. Download dataset: https://www.kaggle.com/datasets/emmarex/plantdisease
  2. Extract to  ./data/PlantVillage/
  3. Run:  python train_model.py
  4. Model saved to: ../backend/model/plant_disease_model.pth
"""

import os
import torch
import torch.nn as nn
from torch.utils.data import DataLoader
from torchvision import datasets, models, transforms

# ── Config ────────────────────────────────────────────────────
DATA_DIR    = "./data/PlantVillage"
MODEL_OUT   = "../backend/model/plant_disease_model.pth"
BATCH_SIZE  = 32
EPOCHS      = 15
LR          = 1e-4
IMG_SIZE    = 224
NUM_WORKERS = 4

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Training on: {DEVICE}")

# ── Transforms ────────────────────────────────────────────────
train_tf = transforms.Compose([
    transforms.RandomResizedCrop(IMG_SIZE),
    transforms.RandomHorizontalFlip(),
    transforms.RandomVerticalFlip(),
    transforms.ColorJitter(brightness=0.3, contrast=0.3, saturation=0.3),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

val_tf = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

# ── Dataset split ─────────────────────────────────────────────
full_ds   = datasets.ImageFolder(DATA_DIR)
n         = len(full_ds)
n_train   = int(0.8 * n)
n_val     = n - n_train
train_ds, val_ds = torch.utils.data.random_split(full_ds, [n_train, n_val])
train_ds.dataset.transform = train_tf
val_ds.dataset.transform   = val_tf

train_loader = DataLoader(train_ds, batch_size=BATCH_SIZE, shuffle=True,  num_workers=NUM_WORKERS)
val_loader   = DataLoader(val_ds,   batch_size=BATCH_SIZE, shuffle=False, num_workers=NUM_WORKERS)

NUM_CLASSES = len(full_ds.classes)
print(f"Classes: {NUM_CLASSES}  |  Train: {n_train}  |  Val: {n_val}")

# ── Model ─────────────────────────────────────────────────────
model = models.efficientnet_b3(pretrained=True)
model.classifier[1] = nn.Linear(model.classifier[1].in_features, NUM_CLASSES)
model = model.to(DEVICE)

criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=LR, weight_decay=1e-4)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=EPOCHS)

# ── Training loop ─────────────────────────────────────────────
best_acc = 0.0

for epoch in range(1, EPOCHS + 1):
    # Train
    model.train()
    running_loss, correct, total = 0.0, 0, 0
    for imgs, labels in train_loader:
        imgs, labels = imgs.to(DEVICE), labels.to(DEVICE)
        optimizer.zero_grad()
        out  = model(imgs)
        loss = criterion(out, labels)
        loss.backward()
        optimizer.step()
        running_loss += loss.item()
        correct += (out.argmax(1) == labels).sum().item()
        total   += labels.size(0)

    train_acc = 100 * correct / total

    # Validate
    model.eval()
    val_correct, val_total = 0, 0
    with torch.no_grad():
        for imgs, labels in val_loader:
            imgs, labels = imgs.to(DEVICE), labels.to(DEVICE)
            out = model(imgs)
            val_correct += (out.argmax(1) == labels).sum().item()
            val_total   += labels.size(0)

    val_acc = 100 * val_correct / val_total
    scheduler.step()

    print(f"Epoch {epoch:02d}/{EPOCHS}  "
          f"Loss: {running_loss/len(train_loader):.4f}  "
          f"Train: {train_acc:.2f}%  Val: {val_acc:.2f}%")

    if val_acc > best_acc:
        best_acc = val_acc
        os.makedirs(os.path.dirname(MODEL_OUT), exist_ok=True)
        torch.save(model.state_dict(), MODEL_OUT)
        print(f"  ✅ Best model saved ({val_acc:.2f}%)")

print(f"\nTraining complete! Best validation accuracy: {best_acc:.2f}%")
print(f"Model saved to: {MODEL_OUT}")
