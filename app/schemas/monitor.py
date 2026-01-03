from sqlalchemy import Column, Integer, String, Boolean, Text, Enum, ForeignKey, JSON, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.base import Base, TimestampMixin
import enum


class MonitorType(str, enum.Enum):
    HTTP = "http"
    HTTPS = "https"
    PING = "ping"
    PORT = "port"
    KEYWORD = "keyword"
    SSL = "ssl"


class MonitorStatus(str, enum.Enum):
    UP = "up"
    DOWN = "down"
    PENDING = "pending"
    DEGRADED = "degraded"


class Monitor(Base, TimestampMixin):
    __tablename__ = "monitors"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    url = Column(String(500), nullable=False)
    type = Column(Enum(MonitorType), default=MonitorType.HTTP)
    interval = Column(Integer, default=300)  # seconds
    is_active = Column(Boolean, default=True)
    status = Column(Enum(MonitorStatus), default=MonitorStatus.PENDING)
    
    # User who created this monitor
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="monitors")
    
    # Additional configuration
    method = Column(String(10), default="GET")
    expected_status = Column(Integer, default=200)
    timeout = Column(Integer, default=10)
    retries = Column(Integer, default=3)
    
    # For keyword monitoring
    expected_keyword = Column(Text, nullable=True)
    
    # For SSL monitoring
    check_ssl = Column(Boolean, default=False)
    ssl_expiry_threshold = Column(Integer, default=30)  # days
    
    # Notification settings
    notify_on_up = Column(Boolean, default=False)
    notify_on_down = Column(Boolean, default=True)
    notification_emails = Column(Text, nullable=True)
    
    # Results relationship
    results = relationship("MonitorResult", back_populates="monitor", cascade="all, delete-orphan")


class MonitorResult(Base, TimestampMixin):
    __tablename__ = "monitor_results"
    
    id = Column(Integer, primary_key=True, index=True)
    monitor_id = Column(Integer, ForeignKey("monitors.id"))
    monitor = relationship("Monitor", back_populates="results")
    
    status_code = Column(Integer, nullable=True)
    response_time = Column(Float, nullable=True)  # in milliseconds
    success = Column(Boolean, default=False)
    error_message = Column(Text, nullable=True)
    
    # HTTP-specific
    headers = Column(JSON, nullable=True)
    
    # SSL-specific
    ssl_expiry_days = Column(Integer, nullable=True)
    ssl_valid = Column(Boolean, nullable=True)
    
    # Location/region where check was performed
    region = Column(String(50), default="default")