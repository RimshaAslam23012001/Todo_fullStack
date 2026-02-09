from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from src.services.task_service import task_service
from src.models.task import Task, TaskBase
from src.config.database import get_session
from pydantic import BaseModel
from typing import List, Optional
from src.api.middleware.auth_middleware import jwt_auth_middleware

router = APIRouter()

from pydantic import BaseModel, validator

class CreateTaskRequest(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False

    @validator('title')
    def validate_title(cls, v):
        if not v or len(v.strip()) == 0:
            raise ValueError('Title cannot be empty')
        if len(v) > 200:
            raise ValueError('Title must be at most 200 characters')
        return v.strip()

    @validator('description')
    def validate_description(cls, v):
        if v and len(v) > 1000:
            raise ValueError('Description must be at most 1000 characters')
        return v

class UpdateTaskRequest(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None

    @validator('title')
    def validate_title(cls, v):
        if v:  # Only validate if title is provided in update request
            if not v or len(v.strip()) == 0:
                raise ValueError('Title cannot be empty')
            if len(v) > 200:
                raise ValueError('Title must be at most 200 characters')
            return v.strip()
        return v

    @validator('description')
    def validate_description(cls, v):
        if v:  # Only validate if description is provided in update request
            if len(v) > 1000:
                raise ValueError('Description must be at most 1000 characters')
            return v
        return v

class TaskResponse(BaseModel):
    id: str
    title: str
    description: Optional[str]
    completed: bool
    user_id: str
    created_at: str
    updated_at: str
    completed_at: Optional[str]

class TaskToggleResponse(BaseModel):
    success: bool
    task: TaskResponse

class DeleteResponse(BaseModel):
    success: bool

def convert_task_to_response(task: Task) -> TaskResponse:
    """
    Convert a Task model to a TaskResponse DTO.

    Args:
        task: Task model instance

    Returns:
        TaskResponse DTO with properly formatted fields
    """
    return TaskResponse(
        id=task.id,
        title=task.title,
        description=task.description,
        completed=task.completed,
        user_id=task.user_id,
        created_at=task.created_at.isoformat() if task.created_at else None,
        updated_at=task.updated_at.isoformat() if task.updated_at else None,
        completed_at=task.completed_at.isoformat() if task.completed_at else None
    )

@router.get("/tasks", response_model=List[TaskResponse])
def get_user_tasks(
    user_id: str,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Retrieve all tasks for a specific user.

    Args:
        user_id: ID of the user whose tasks to retrieve
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        List of TaskResponse objects for the user
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot access tasks for another user"
        )

    tasks = task_service.get_tasks_by_user(session, user_id)
    return [convert_task_to_response(task) for task in tasks]

@router.post("/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    user_id: str,
    request: CreateTaskRequest,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Create a new task for a specific user.

    Args:
        user_id: ID of the user creating the task
        request: Task creation request containing title, description, etc.
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        Created TaskResponse object
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot create tasks for another user"
        )

    task_data = TaskBase(
        title=request.title,
        description=request.description,
        user_id=user_id,
        completed=request.completed
    )

    task = task_service.create_task(session, task_data)
    return convert_task_to_response(task)

@router.get("/tasks/{id}", response_model=TaskResponse)
def get_task(
    user_id: str,
    id: str,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Retrieve a specific task by its ID and user ID.

    Args:
        user_id: ID of the user who owns the task
        id: ID of the task to retrieve
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        TaskResponse object for the requested task
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot access tasks for another user"
        )

    task = task_service.get_task_by_id(session, id, user_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    return convert_task_to_response(task)

@router.put("/tasks/{id}", response_model=TaskResponse)
def update_task(
    user_id: str,
    id: str,
    request: UpdateTaskRequest,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Update a specific task with the provided data.

    Args:
        user_id: ID of the user who owns the task
        id: ID of the task to update
        request: Task update request containing optional fields to update
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        Updated TaskResponse object
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot update tasks for another user"
        )

    # Get the existing task
    existing_task = task_service.get_task_by_id(session, id, user_id)
    if not existing_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )

    # Prepare updated task data
    updated_task_data = TaskBase(
        title=request.title if request.title is not None else existing_task.title,
        description=request.description if request.description is not None else existing_task.description,
        completed=request.completed if request.completed is not None else existing_task.completed,
        user_id=user_id
    )

    # Update the task
    updated_task = task_service.update_task(session, id, user_id, updated_task_data)
    if not updated_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task could not be updated"
        )

    return convert_task_to_response(updated_task)

@router.delete("/tasks/{id}", response_model=DeleteResponse)
def delete_task(
    user_id: str,
    id: str,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task.

    Args:
        user_id: ID of the user who owns the task
        id: ID of the task to delete
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        DeleteResponse indicating success of the operation
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot delete tasks for another user"
        )

    success = task_service.delete_task(session, id, user_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    return DeleteResponse(success=True)

@router.patch("/tasks/{id}/complete", response_model=TaskResponse)
def toggle_task_completion(
    user_id: str,
    id: str,
    authenticated_user_id: str = Depends(jwt_auth_middleware),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task.

    Args:
        user_id: ID of the user who owns the task
        id: ID of the task to toggle completion status for
        authenticated_user_id: ID of the authenticated user (from JWT)
        session: Database session for the operation

    Returns:
        Updated TaskResponse object with toggled completion status
    """
    # Verify that the requested user_id matches the authenticated user
    if user_id != authenticated_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot update tasks for another user"
        )

    task = task_service.toggle_task_completion(session, id, user_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    return convert_task_to_response(task)