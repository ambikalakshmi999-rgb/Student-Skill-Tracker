import React from 'react';
import { FolderOpen, Plus } from 'lucide-react';

export default function EmptyState({
  title = "No items found",
  description = "Get started by adding your first item or adjusting your search filter.",
  actionText = "Add New Item",
  onAction,
  icon: Icon = FolderOpen,
}) {
  return (
    <div className="glass-card p-12 text-center rounded-2xl flex flex-col items-center justify-center my-6">
      <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-6">
        {description}
      </p>
      {onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          {actionText}
        </button>
      )}
    </div>
  );
}
