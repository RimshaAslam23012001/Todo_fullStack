from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.task_router import router as task_router
from src.api.auth_router import router as auth_router
from src.config.settings import settings
from src.database_init import create_db_and_tables

app = FastAPI(
    title=settings.app_name,
    description=settings.app_description,
    version=settings.app_version,
)

# =========================
# ✅ CORS CONFIG (IMPORTANT)
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# Startup Event
# =========================
@app.on_event("startup")
def on_startup():
    """Initialize database tables on application startup."""
    create_db_and_tables()

# =========================
# Routers
# =========================

# Auth routes → /api/auth/*
app.include_router(auth_router, prefix="/api/auth", tags=["auth"])

# Task routes → /api/{user_id}/*
app.include_router(task_router, prefix="/api/{user_id}", tags=["tasks"])

# =========================
# Health & Root
# =========================
@app.get("/")
def read_root():
    return {"message": "Backend API for Todo App - Task Management Service"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "task-management"}
