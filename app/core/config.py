"""
Configuration settings
"""
import os
from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # API
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "CyberGuard"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/cyberguard")
    
    # Monitoring
    MONITORING_INTERVAL: int = 300  # 5 minutes
    ALERT_THRESHOLD: float = 0.8
    
    # Email
    SMTP_SERVER: str = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", 587))
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    
    # ML/DL
    ML_MODEL_PATH: str = "models/anomaly_detector.pkl"
    DL_MODEL_PATH: str = "models/threat_classifier.h5"
    
    class Config:
        env_file = ".env"

settings = Settings()