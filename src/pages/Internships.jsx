import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Briefcase, MapPin, ExternalLink, Edit2, Trash2, Calendar, CheckCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import InternshipForm from '../components/forms/InternshipForm';
import EmptyState from '../components/ui/EmptyState';

export default function Internships() {
  const { internships, addInternship, updateInternship, deleteInternship } = useData();

  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);

  const filteredInternships = internships.filter((intern) => {
    return (
      intern.company.toLowerCase().includes(search.toLowerCase()) ||
      intern.position.toLowerCase().includes(search.toLowerCase()) ||
      intern.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleEdit = (intern) => {
    setEditingInternship(intern);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingInternship) {
      updateInternship(editingInternship.id, data);
    } else {
      addInternship(data);
    }
    setEditingInternship(null);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Internships & Experience ({internships.length})
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track professional work experience, company roles, and key achievements.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingInternship(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Internship</span>
        </button>
      </div>

      {/* Control Bar */}
      <div className="glass-card p-4 rounded-2xl flex items-center border border-slate-200/80 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search internships by company, role, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pl-10 w-full text-sm"
          />
        </div>
      </div>

      {/* Internships Timeline List */}
      {filteredInternships.length === 0 ? (
        <EmptyState
          title="No internships logged"
          description="Log your software engineering, research, or product internships to showcase real-world impact."
          actionText="Add Internship"
          onAction={() => {
            setEditingInternship(null);
            setIsFormOpen(true);
          }}
          icon={Briefcase}
        />
      ) : (
        <div className="space-y-6">
          <AnimatePresence>
            {filteredInternships.map((intern, index) => (
              <motion.div
                key={intern.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/60 dark:border-slate-800/60">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 font-sans">
                        {intern.position}
                      </h3>
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        {intern.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-500 space-y-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {intern.duration}
                    </span>
                    {intern.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {intern.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {intern.description}
                </p>

                {/* Skills Used Badges */}
                {intern.skillsUsed && intern.skillsUsed.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                      Skills Applied
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {intern.skillsUsed.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Controls */}
                <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
                  {intern.certificateUrl ? (
                    <a
                      href={intern.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      <CheckCircle className="w-4 h-4 text-indigo-500" />
                      <span>Completion Letter</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(intern)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Edit Internship"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteInternship(intern.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Delete Internship"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal Form */}
      <InternshipForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingInternship(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingInternship}
      />
    </div>
  );
}
