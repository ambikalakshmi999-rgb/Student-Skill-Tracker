import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Trophy, Edit2, Trash2, Calendar, Award } from 'lucide-react';
import { useData } from '../context/DataContext';
import AchievementForm from '../components/forms/AchievementForm';
import EmptyState from '../components/ui/EmptyState';
import { formatDate } from '../utils/formatters';

export default function Achievements() {
  const { achievements, addAchievement, updateAchievement, deleteAchievement } = useData();

  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState(null);

  const filteredAchievements = achievements.filter((ach) => {
    return (
      ach.title.toLowerCase().includes(search.toLowerCase()) ||
      ach.description.toLowerCase().includes(search.toLowerCase()) ||
      (ach.category && ach.category.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const handleEdit = (ach) => {
    setEditingAchievement(ach);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingAchievement) {
      updateAchievement(editingAchievement.id, data);
    } else {
      addAchievement(data);
    }
    setEditingAchievement(null);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Achievements & Awards ({achievements.length})
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Celebrate hackathon wins, academic honors, open-source milestones, and leadership awards.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingAchievement(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* Control Bar */}
      <div className="glass-card p-4 rounded-2xl flex items-center border border-slate-200/80 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search achievements by title, category, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pl-10 w-full text-sm"
          />
        </div>
      </div>

      {/* Achievements Gallery Grid */}
      {filteredAchievements.length === 0 ? (
        <EmptyState
          title="No achievements logged"
          description="Record your competition victories, Dean's list honors, and hackathon awards."
          actionText="Add Achievement"
          onAction={() => {
            setEditingAchievement(null);
            setIsFormOpen(true);
          }}
          icon={Trophy}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredAchievements.map((ach) => (
              <motion.div
                key={ach.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
              >
                {/* Image Banner */}
                {ach.imageUrl && (
                  <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                    <img
                      src={ach.imageUrl}
                      alt={ach.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500 text-white shadow-md">
                      {ach.category || 'Award'}
                    </span>
                  </div>
                )}

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-sans leading-snug">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {ach.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(ach.date)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(ach)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Edit Achievement"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteAchievement(ach.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Delete Achievement"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal Form */}
      <AchievementForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingAchievement(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingAchievement}
      />
    </div>
  );
}
