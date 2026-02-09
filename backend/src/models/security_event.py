from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid

class SecurityEventBase(SQLModel):
    event_type: str = Field(nullable=False)  # login, logout, failed_attempt, etc.
    user_id: Optional[str] = Field(default=None)
    ip_address: Optional[str] = Field(default=None)
    user_agent: Optional[str] = Field(default=None)
    success: bool = Field(default=True)
    timestamp: Optional[datetime] = Field(default_factory=datetime.utcnow)

class SecurityEvent(SecurityEventBase, table=True):
    """
    Security Event entity for logging authentication-related events for monitoring
    and security analysis.
    """
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)

    def __repr__(self):
        return f"<SecurityEvent(id={self.id}, type={self.event_type}, success={self.success})>"