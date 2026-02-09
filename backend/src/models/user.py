from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid

class UserBase(SQLModel):
    email: str = Field(unique=True, nullable=False)
    email_verified: bool = Field(default=False)

class User(UserBase, table=True):
    """
    User entity representing an authenticated user account with unique identifier,
    email, and authentication credentials.
    """
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    password_hash: str = Field(nullable=False)
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

    def __repr__(self):
        return f"<User(id={self.id}, email={self.email})>"