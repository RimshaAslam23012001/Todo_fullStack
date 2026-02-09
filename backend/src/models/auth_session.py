from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid

class AuthSessionBase(SQLModel):
    user_id: str = Field(nullable=False)
    jwt_token: str = Field(nullable=False)
    expires_at: datetime = Field(nullable=False)
    device_info: Optional[str] = Field(default=None)

class AuthSession(AuthSessionBase, table=True):
    """
    Authentication Session entity representing the authenticated state of a user
    with associated token validity period.
    """
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    last_accessed: Optional[datetime] = Field(default_factory=datetime.utcnow)

    def __repr__(self):
        return f"<AuthSession(id={self.id}, user_id={self.user_id})>"