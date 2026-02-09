from sqlmodel import SQLModel
from src.config.database import engine
# Import all models to register them with SQLModel
from src.models import User, Task, AuthSession, SecurityEvent, JwtToken

def create_db_and_tables():
    """
    Create all database tables based on SQLModel definitions.
    This function should be called on application startup.
    """
    print("Creating database tables...")
    SQLModel.metadata.create_all(engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    create_db_and_tables()