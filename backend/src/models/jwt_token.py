from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid

class JwtTokenBase(SQLModel):
    token: str = Field(unique=True, nullable=False)
    user_id: str = Field(nullable=False)
    token_type: str = Field(default="access")
    expires_at: datetime = Field(nullable=False)

class JwtToken(JwtTokenBase, table=True):
    """
    JWT Token entity containing user identity claims and signed with a shared secret
    for verification purposes.
    """
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    issued_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    revoked: bool = Field(default=False)

    def __repr__(self):
        return f"<JwtToken(id={self.id}, user_id={self.user_id}, type={self.token_type})>"