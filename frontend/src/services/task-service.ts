import ApiClient from './api-client';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskApiResponse } from '@/types/task';

class TaskService {
  /**
   * Get all tasks for a specific user
   */
  async getUserTasks(userId: string): Promise<Task[]> {
    const response = await ApiClient.get(`/users/${userId}/tasks`);

    // Transform API response to frontend Task model
    return response.map((apiTask: TaskApiResponse) => this.transformApiTask(apiTask));
  }

  /**
   * Get a specific task by ID
   */
  async getTaskById(userId: string, taskId: string): Promise<Task> {
    const response = await ApiClient.get(`/users/${userId}/tasks/${taskId}`);
    return this.transformApiTask(response);
  }

  /**
   * Create a new task
   */
  async createTask(userId: string, taskData: CreateTaskRequest): Promise<Task> {
    const response = await ApiClient.post(`/users/${userId}/tasks`, taskData);
    return this.transformApiTask(response);
  }

  /**
   * Update a task
   */
  async updateTask(userId: string, taskId: string, taskData: UpdateTaskRequest): Promise<Task> {
    const response = await ApiClient.put(`/users/${userId}/tasks/${taskId}`, taskData);
    return this.transformApiTask(response);
  }

  /**
   * Delete a task
   */
  async deleteTask(userId: string, taskId: string): Promise<boolean> {
    await ApiClient.delete(`/users/${userId}/tasks/${taskId}`);
    return true; // If no error was thrown, assume success
  }

  /**
   * Toggle task completion status
   */
  async toggleTaskCompletion(userId: string, taskId: string): Promise<Task> {
    const response = await ApiClient.patch(`/users/${userId}/tasks/${taskId}/complete`);
    return this.transformApiTask(response);
  }

  /**
   * Transform API task response to frontend Task model
   */
  private transformApiTask(apiTask: TaskApiResponse): Task {
    return {
      id: apiTask.id,
      title: apiTask.title,
      description: apiTask.description,
      completed: apiTask.completed,
      userId: apiTask.user_id,
      createdAt: apiTask.created_at,
      updatedAt: apiTask.updated_at,
      completedAt: apiTask.completed_at || undefined,
    };
  }
}

// Export singleton instance
export default new TaskService();