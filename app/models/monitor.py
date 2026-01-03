"""
Database model for monitoring targets
"""
from sqlalchemy import Column, Integer, String, DateTime, Float, Boolean, JSON
from sqlalchemy.sql import func
from app.database.base import Base

class Monitor(Base):
    __tablename__ = "monitors"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    target_url = Column(String, nullable=False)
    type = Column(String, nullable=False)  # website, domain, system
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Website monitoring fields
    status = Column(String, default="unknown")
    response_time = Column(Float, default=0.0)
    status_code = Column(Integer, default=0)
    last_check = Column(DateTime(timezone=True))
    
    # Domain tracking fields
    domain_expiry = Column(DateTime(timezone=True), nullable=True)
    registrar = Column(String, nullable=True)
    
    # System monitoring fields
    system_metrics = Column(JSON, nullable=True)
    
    # Alert settings
    alert_threshold = Column(Float, default=0.8)
    email_notifications = Column(Boolean, default=True)
    
    class Config:
        orm_mode = True