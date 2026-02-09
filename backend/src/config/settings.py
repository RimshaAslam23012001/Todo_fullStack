try:
    from pydantic_settings import BaseSettings
except ImportError:
    from pydantic import BaseSettings

from typing import Optional

class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    """
    # App settings
    app_name: str = "Todo App Task Management API"
    app_description: str = "Secure task management system for the Todo application"
    app_version: str = "0.1.0"

    # Database settings
    database_url: str

    # JWT settings
    jwt_secret_key: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # Debug settings
    debug: bool = False

    class Config:
        env_file = ".env"
        env_file_encoding = 'utf-8'
        case_sensitive = False # Ensures DATABASE_URL matches database_url
        extra = "allow"

# Create settings instance
settings = Settings()