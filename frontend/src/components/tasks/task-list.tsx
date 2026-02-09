import { Task } from '@/types/task';
import TaskItem from '@/components/tasks/task-item';

interface TaskListProps {
  tasks: Task[];
  onTaskUpdated: (task: Task) => void;
  onTaskDeleted: (taskId: string) => void;
  onTaskToggled: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskUpdated, onTaskDeleted, onTaskToggled }) => {
  if (tasks.length === 0) {
    return (
      <div className="oceanic-empty-state py-16">
        <div className="relative">
          {/* Calm Wave SVG Illustration */}
          <svg
            className="w-32 h-32 mx-auto mb-6 text-cyan-500 opacity-80"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,50 Q25,30 50,50 T100,50 V100 H0 Z"
              fill="currentColor"
              opacity="0.4"
            />
            <path
              d="M0,60 Q25,40 50,60 T100,60 V100 H0 Z"
              fill="currentColor"
              opacity="0.3"
            />
            <path
              d="M0,70 Q25,50 50,70 T100,70 V100 H0 Z"
              fill="currentColor"
              opacity="0.2"
            />
            {/* Friendly bubble */}
            <circle cx="70" cy="30" r="5" fill="currentColor" opacity="0.6" />
            <circle cx="72" cy="28" r="1.5" fill="#0f172a" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-slate-50">Your tasks are clear</h3>
        <p className="mt-2 text-slate-400">Dive into your day!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onTaskUpdated={onTaskUpdated}
          onTaskDeleted={onTaskDeleted}
          onTaskToggled={onTaskToggled}
        />
      ))}
    </ul>
  );
};

export default TaskList;