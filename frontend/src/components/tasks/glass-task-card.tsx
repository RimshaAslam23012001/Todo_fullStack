'use client';

import { useState, useEffect } from 'react';

interface TaskCardProps {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt?: string;
  onToggleComplete: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
  onEdit?: (id: string, title: string, description: string) => void;
}

const GlassTaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  completed,
  createdAt,
  updatedAt,
  onToggleComplete,
  onDelete,
  onEdit
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setEditTitle(title);
    setEditDescription(description || '');
  }, [title, description]);

  const handleSaveEdit = () => {
    if (onEdit && editTitle.trim()) {
      onEdit(id, editTitle, editDescription);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(id);
    }, 300); // Allow animation to complete
  };

  return (
    <div
      className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 transition-all duration-300 will-change-transform hover:border-cyan-500/50 task-item ${
        completed
          ? 'border-emerald-500/30 bg-emerald-500/10'
          : 'border-white/20'
      } ${isDeleting ? 'animate-pulse opacity-0 scale-95' : 'opacity-100 scale-100'}`}
    >
      <div>
        {isEditing ? (
          <div className="space-y-4 animate-fade-in-down">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
              autoFocus
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="w-full bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
              rows={3}
            />
            <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-2 sm:space-y-0 pt-2">
              <button
                onClick={handleSaveEdit}
                className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl px-4 py-2 font-medium touch-target"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditTitle(title);
                  setEditDescription(description || '');
                }}
                className="bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-xl px-4 py-2 font-medium touch-target"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <button
                  onClick={() => onToggleComplete(id, completed)}
                  className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 touch-target ${
                    completed
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-400 hover:border-emerald-500'
                  }`}
                  aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}
                >
                  {completed && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-base font-medium transition-all wrap-break-word ${
                    completed
                      ? 'text-emerald-400 line-through'
                      : 'text-slate-50'
                  }`}>
                    {title}
                  </h3>
                  {description && (
                    <p className={`mt-1 text-sm transition-all word-break ${
                      completed
                        ? 'text-emerald-500/80'
                        : 'text-slate-400'
                    }`}>
                      {description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex space-x-2 shrink-0">
                {onEdit && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-slate-700/50 text-slate-300 border border-slate-600/50 p-2 rounded-full touch-target"
                    aria-label="Edit task"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                )}
                <button
                  onClick={handleDelete}
                  className="bg-rose-500/20 text-rose-400 border border-rose-500/30 p-2 rounded-full touch-target"
                  aria-label="Delete task"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Status Badge and Timestamps – TIME FIXED HERE */}
            <div className="mt-4 pt-3 border-t border-slate-700/50">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                  completed
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}>
                  {completed ? (
                    <>
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Completed
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      Pending
                    </>
                  )}
                </span>
              </div>

              <div className="flex flex-col gap-1 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Created: {new Date(createdAt).toLocaleString('en-US', {
                    timeZone: 'Asia/Karachi',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  })}</span>
                </div>
                {updatedAt && updatedAt !== createdAt && (
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Updated: {new Date(updatedAt).toLocaleString('en-US', {
                      timeZone: 'Asia/Karachi',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })}</span>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GlassTaskCard;