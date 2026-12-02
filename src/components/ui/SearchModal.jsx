import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Code2, Award, Briefcase, Trophy, Wrench, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function SearchModal({ isOpen, onClose, onOpen }) {
  const [query, setQuery] = useState('');
  const { skills, projects, certifications, internships, achievements } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onOpen();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onOpen]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredSkills = q
    ? skills.filter(
        (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
      )
    : [];

  const filteredProjects = q
    ? projects.filter(
        (p) => p.title.toLowerCase().includes(q) || p.technologies.some((t) => t.toLowerCase().includes(q))
      )
    : [];

  const filteredCertifications = q
    ? certifications.filter(
        (c) => c.name.toLowerCase().includes(q) || c.organization.toLowerCase().includes(q)
      )
    : [];

  const filteredInternships = q
    ? internships.filter(
        (i) => i.company.toLowerCase().includes(q) || i.position.toLowerCase().includes(q)
      )
    : [];

  const filteredAchievements = q
    ? achievements.filter(
        (a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
      )
    : [];

  const handleSelect = (path) => {
    onClose();
    setQuery('');
    navigate(path);
  };

  const totalResults =
    filteredSkills.length +
    filteredProjects.length +
    filteredCertifications.length +
    filteredInternships.length +
    filteredAchievements.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
        >
          {/* Input Box */}
          <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Quick search skills, projects, certifications, internships..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none text-base"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-4 space-y-4">
            {!query && (
              <div className="text-center py-8 text-slate-400 text-sm">
                Type keywords to search across all student portfolio modules.
              </div>
            )}

            {query && totalResults === 0 && (
              <div className="text-center py-8 text-slate-400 text-sm">
                No matching results found for "<span className="font-semibold">{query}</span>".
              </div>
            )}

            {filteredSkills.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-indigo-500" /> Skills ({filteredSkills.length})
                </div>
                <div className="space-y-1">
                  {filteredSkills.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSelect('/skills')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between items-center transition-colors"
                    >
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-200">
                        {s.name}
                      </span>
                      <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50">
                        {s.category} • {s.level}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredProjects.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-purple-500" /> Projects ({filteredProjects.length})
                </div>
                <div className="space-y-1">
                  {filteredProjects.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelect('/projects')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between items-center transition-colors"
                    >
                      <div>
                        <div className="font-medium text-sm text-slate-800 dark:text-slate-200">
                          {p.title}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1">{p.description}</div>
                      </div>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
                        {p.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredCertifications.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-500" /> Certifications ({filteredCertifications.length})
                </div>
                <div className="space-y-1">
                  {filteredCertifications.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleSelect('/certifications')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between items-center transition-colors"
                    >
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-200">
                        {c.name}
                      </span>
                      <span className="text-xs text-amber-600 dark:text-amber-400">
                        {c.organization}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredInternships.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-500" /> Internships ({filteredInternships.length})
                </div>
                <div className="space-y-1">
                  {filteredInternships.map((i) => (
                    <button
                      key={i.id}
                      onClick={() => handleSelect('/internships')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between items-center transition-colors"
                    >
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-200">
                        {i.position} at {i.company}
                      </span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400">
                        {i.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredAchievements.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-rose-500" /> Achievements ({filteredAchievements.length})
                </div>
                <div className="space-y-1">
                  {filteredAchievements.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => handleSelect('/achievements')}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between items-center transition-colors"
                    >
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-200">
                        {a.title}
                      </span>
                      <span className="text-xs text-rose-600 dark:text-rose-400">{a.date}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-400 flex justify-between items-center">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-mono">Esc</kbd> to exit</span>
            <span>Global Portfolio Index</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
