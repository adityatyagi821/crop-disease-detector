from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import predict, health

app = FastAPI(
    title="Crop Disease Detector API",
    description="AI-powered plant disease detection with Grad-CAM visualization",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api", tags=["Health"])
app.include_router(predict.router, prefix="/api", tags=["Prediction"])

@app.get("/")
def root():
    return {"message": "Crop Disease Detector API is running!"}
