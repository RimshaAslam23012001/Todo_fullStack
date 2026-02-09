from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone
import uuid

class TaskBase(SQLModel):
    """
    Base properties for a Task.
    """
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)
    user_id: str = Field(foreign_key="user.id")

class Task(TaskBase, table=True):
    """
    Main Task entity for the database.
    This handles all the date and time logic correctly for Neon/PostgreSQL.
    """
    # Unique ID using UUID v4 (Stored as string)
    id: str = Field(
        default_factory=lambda: str(uuid.uuid4()), 
        primary_key=True,
        index=True
    )
    
    # 1. Created At: Isme timezone.utc add kiya hai taake format hamesha valid rahe
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
        nullable=False
    )
    
    # 2. Updated At: Ye har dafa change hoga jab aap task update karenge
    updated_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
        sa_column_kwargs={
            "onupdate": lambda: datetime.now(timezone.utc)
        }
    )
    
    # 3. Completed At: Optional field, starts as None
    completed_at: Optional[datetime] = Field(default=None)

    def __repr__(self):
        return f"<Task(id={self.id}, title={self.title}, user_id={self.user_id})>"