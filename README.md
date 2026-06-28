# 🌿 CropAI — Crop Disease Detector

> AI-powered plant disease detection with Grad-CAM visualization.  
> Final Year CSE Project · Built with React + FastAPI + EfficientNet

---

## 🚀 Features
- Upload plant photo → get disease diagnosis in seconds
- 38 disease classes across 14 crop types (PlantVillage dataset)
- Grad-CAM heatmap shows *exactly where* the disease is detected
- Organic + chemical treatment recommendations
- Hindi language support for farmers
- Demo mode works without a trained model (mock predictions)
- Cloud-ready: Vercel (frontend) + Render (backend)

---

## 📁 Project Structure

```
crop-disease-detector/
├── backend/               # FastAPI Python backend
│   ├── app/
│   │   ├── main.py        # App entry point
│   │   ├── api/           # Route handlers
│   │   ├── core/          # Disease data & classes
│   │   └── services/      # ML model logic
│   ├── model/             # Place .pth file here (see Training)
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── pages/         # Page views
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # API helpers
│   ├── public/
│   └── package.json
├── train_model.py         # EfficientNet training script
├── render.yaml            # Render deployment config
└── README.md
```

---

## ⚡ Quick Start (Local)

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API will run at: http://localhost:8000  
Swagger docs: http://localhost:8000/docs

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # Edit API URL if needed
npm start
```

App will run at: http://localhost:3000

---

## 🧠 Training the Model (Optional)

Without a trained model, the app runs in **demo mode** with mock predictions.

To use a real model:

### Step 1 — Download PlantVillage Dataset
- Kaggle: https://www.kaggle.com/datasets/emmarex/plantdisease
- Extract to: `./data/PlantVillage/`

### Step 2 — Install PyTorch

```bash
pip install torch torchvision opencv-python-headless
```

### Step 3 — Train

```bash
python train_model.py
# Training takes ~2-3 hours on GPU, 8-12 hours on CPU
# Model saved to: backend/model/plant_disease_model.pth
```

### Step 4 — Enable in Backend

In `backend/requirements.txt`, uncomment:
```
torch==2.3.0
torchvision==0.18.0
opencv-python-headless==4.9.0.80
```

Then restart the backend.

---

## ☁️ Cloud Deployment

### Backend → Render.com

1. Push code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your GitHub repo
4. Settings:
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Deploy!
6. Copy your Render URL (e.g. `https://crop-disease-api.onrender.com`)

### Frontend → Vercel.com

1. Go to https://vercel.com → New Project
2. Import your GitHub repo
3. Settings:
   - Root Directory: `frontend`
   - Framework: Create React App
4. Add Environment Variable:
   - `REACT_APP_API_URL` = your Render URL
5. Deploy!

---

## 🌱 Supported Crops & Diseases

| Crop     | Diseases Detected |
|----------|-------------------|
| Tomato   | Early blight, Late blight, Bacterial spot, Leaf mold, Mosaic virus, +more |
| Potato   | Early blight, Late blight |
| Apple    | Apple scab, Black rot, Cedar rust |
| Corn     | Common rust, Gray leaf spot, Northern blight |
| Grape    | Black rot, Esca, Leaf blight |
| Pepper   | Bacterial spot |
| Peach    | Bacterial spot |
| + more   | Blueberry, Cherry, Orange, Raspberry, Soybean, Squash, Strawberry |

---

## 📊 Tech Stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | React 18, Tailwind-inspired CSS, react-dropzone |
| Backend    | FastAPI, Uvicorn, Python 3.11 |
| AI Model   | EfficientNet-B3 (PyTorch), Grad-CAM |
| Dataset    | PlantVillage (54K+ images, 38 classes) |
| Deployment | Vercel + Render |

---

## 🔬 API Endpoints

| Method | Endpoint       | Description |
|--------|----------------|-------------|
| GET    | /api/health    | Health check |
| POST   | /api/predict   | Upload image → get diagnosis |

### Example API call:
```bash
curl -X POST "http://localhost:8000/api/predict" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@leaf.jpg"
```

---

## 👨‍💻 Developed By

👨‍💻 Developed By
Built with ❤️ by Aditya Tyagi
Technologies: React · FastAPI · PyTorch · PlantVillage

---

> ⚠️ For educational purposes. Not a substitute for professional agricultural advice.
