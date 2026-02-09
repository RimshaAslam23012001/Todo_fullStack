from sqlmodel import create_engine, Session
from src.config.settings import settings

# Initialize the database engine with PostgreSQL-compatible pooling settings
# settings.database_url should be your Neon connection string from the .env file
engine = create_engine(
    settings.database_url,
    # When enabled, SQL queries will be printed to the terminal for debugging
    echo=settings.debug,  
    # Checks if the database connection is still alive before using it
    pool_pre_ping=True,  
    # Refreshes connections every 5 minutes to prevent Neon from closing idle connections
    pool_recycle=300,    
    # Required for Neon: Ensures the connection is encrypted via SSL
    # Only applies if we are not working on a local database
    connect_args={"sslmode": "require"} if "localhost" not in settings.database_url else {}
)

def get_session():
    """
    Generator function that provides a database session.
    Used for FastAPI dependency injection to ensure each request gets its own session.
    """
    with Session(engine) as session:
        try:
            yield session
        finally:
            # Ensures the session is properly closed after the request is finished
            session.close()