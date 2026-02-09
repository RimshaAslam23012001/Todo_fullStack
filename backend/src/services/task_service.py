from sqlmodel import Session, select
from src.models.task import Task, TaskBase
from typing import List, Optional
from datetime import datetime
from src.utils.logging_utils import logging_utils

class TaskService:
    """
    Service class handling task management operations including create, read, update, delete,
    and user-specific access controls.
    """

    def create_task(self, session: Session, task_data: TaskBase) -> Task:
        """
        Create a new task with the provided data.

        Args:
            session: Database session for transaction
            task_data: Task data including title, description, user_id, etc.

        Returns:
            Created Task object
        """
        task = Task(
            title=task_data.title,
            description=task_data.description,
            user_id=task_data.user_id,
            completed=task_data.completed
        )

        session.add(task)
        session.commit()
        session.refresh(task)

        # Log the task creation
        logging_utils.log_task_creation(task.user_id, task.id, task.title)

        return task

    def get_tasks_by_user(self, session: Session, user_id: str) -> List[Task]:
        """
        Retrieve all tasks for a specific user.

        Args:
            session: Database session for transaction
            user_id: ID of the user whose tasks to retrieve

        Returns:
            List of Task objects belonging to the user
        """
        statement = select(Task).where(Task.user_id == user_id)
        tasks = session.exec(statement).all()

        # Log the task retrieval
        logging_utils.log_task_retrieval(user_id)

        return tasks

    def get_task_by_id(self, session: Session, task_id: str, user_id: str) -> Optional[Task]:
        """
        Retrieve a specific task by its ID and user ID.

        Args:
            session: Database session for transaction
            task_id: ID of the task to retrieve
            user_id: ID of the user who owns the task

        Returns:
            Task object if found and owned by user, None otherwise
        """
        statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
        task = session.exec(statement).first()

        # Log the task retrieval
        if task:
            logging_utils.log_task_retrieval(user_id, task_id)

        return task

    def update_task(self, session: Session, task_id: str, user_id: str, task_data: TaskBase) -> Optional[Task]:
        """
        Update a specific task with the provided data.

        Args:
            session: Database session for transaction
            task_id: ID of the task to update
            user_id: ID of the user who owns the task
            task_data: Updated task data

        Returns:
            Updated Task object if successful, None if task not found or not owned by user
        """
        task = self.get_task_by_id(session, task_id, user_id)
        if not task:
            return None

        # Store original values for logging
        original_title = task.title

        # Update task fields
        task.title = task_data.title
        task.description = task_data.description
        task.completed = task_data.completed
        task.updated_at = datetime.utcnow()

        if task.completed and not task.completed_at:
            task.completed_at = datetime.utcnow()
        elif not task.completed and task.completed_at:
            task.completed_at = None

        session.add(task)
        session.commit()
        session.refresh(task)

        # Log the task update
        logging_utils.log_task_update(user_id, task_id, task.title)

        return task

    def delete_task(self, session: Session, task_id: str, user_id: str) -> bool:
        """
        Delete a specific task.

        Args:
            session: Database session for transaction
            task_id: ID of the task to delete
            user_id: ID of the user who owns the task

        Returns:
            Boolean indicating success of deletion
        """
        task = self.get_task_by_id(session, task_id, user_id)
        if not task:
            return False

        session.delete(task)
        session.commit()

        # Log the task deletion
        logging_utils.log_task_deletion(user_id, task_id)

        return True

    def toggle_task_completion(self, session: Session, task_id: str, user_id: str) -> Optional[Task]:
        """
        Toggle the completion status of a specific task.

        Args:
            session: Database session for transaction
            task_id: ID of the task to toggle
            user_id: ID of the user who owns the task

        Returns:
            Updated Task object with toggled completion status, None if task not found or not owned by user
        """
        task = self.get_task_by_id(session, task_id, user_id)
        if not task:
            return None

        # Store original completion status for logging
        original_completed_status = task.completed

        # Toggle completion status
        task.completed = not task.completed
        task.updated_at = datetime.utcnow()

        if task.completed and not task.completed_at:
            task.completed_at = datetime.utcnow()
        elif not task.completed and task.completed_at:
            task.completed_at = None

        session.add(task)
        session.commit()
        session.refresh(task)

        # Log the task completion toggle
        logging_utils.log_task_completion_toggle(user_id, task_id, task.completed)

        return task

# Global instance
task_service = TaskService()