from pydantic_settings import BaseSettings
from typing import List, Optional

class Settings(BaseSettings):
    # CyberGuard Configuration
    PROJECT_NAME: str = "CyberGuard"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Monitoring Settings
    DEFAULT_CHECK_INTERVAL: int = 300
    REQUEST_TIMEOUT: int = 30
    MAX_REDIRECTS: int = 5
    USER_AGENT: str = "CyberGuard-Monitor/1.0"
    
    # Alerting
    ALERT_WEBHOOK_URL: Optional[str] = None
    SLACK_WEBHOOK_URL: Optional[str] = None
    ALERT_EMAILS: List[str] = []
    
    # Security
    SECRET_KEY: str = "change-in-production"
    ALGORITHM: str = "HS256"
    
    # CORS
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000"]
    
    # Performance
    MAX_CONCURRENT_CHECKS: int = 10
    RETRY_ATTEMPTS: int = 3
    RETRY_DELAY: int = 5
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()