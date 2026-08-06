import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, ArrowUpDown, Edit2, Trash2, Wrench, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import SkillForm from '../components/forms/SkillForm';
import EmptyState from '../components/ui/EmptyState';
import { getSkillLevelBadgeColor, formatDate } from '../utils/formatters';

export default function Skills() {
  const { skills, addSkill, updateSkill, deleteSkill } = useData();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('progress-desc');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  const categories = ['All', 'Frontend', 'Backend', 'Languages', 'Database', 'DevOps', 'AI / ML', 'Tools', 'Soft Skills'];

  // Filter skills
  const filteredSkills = skills.filter((skill) => {
    const matchesSearch =
      skill.name.toLowerCase().includes(search.toLowerCase()) ||
      skill.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || skill.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // Sort skills
  const sortedSkills = [...filteredSkills].sort((a, b) => {
    if (sortBy === 'progress-desc') return b.progress - a.progress;
    if (sortBy === 'progress-asc') return a.progress - b.progress;
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    if (sortBy === 'date-desc') return new Date(b.dateLearned) - new Date(a.dateLearned);
    return 0;
  });

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingSkill) {
      updateSkill(editingSkill.id, data);
    } else {
      addSkill(data);
    }
    setEditingSkill(null);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Technical Skills ({skills.length})
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your technology matrix, proficiency levels, and learning progression.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingSkill(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </div>

      {/* Control Bar: Search, Category Filter, Sort */}
      <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4 border border-slate-200/80 dark:border-slate-800">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search skills by name or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pl-10 w-full text-sm"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="glass-input text-sm w-full md:w-44"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="glass-input text-sm w-full md:w-48"
          >
            <option value="progress-desc">Progress: High to Low</option>
            <option value="progress-asc">Progress: Low to High</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="date-desc">Newest First</option>
          </select>
        </div>
      </div>

      {/* Skills Grid */}
      {sortedSkills.length === 0 ? (
        <EmptyState
          title="No skills found"
          description="Try modifying your search or filter keywords, or add your first skill."
          actionText="Add New Skill"
          onAction={() => {
            setEditingSkill(null);
            setIsFormOpen(true);
          }}
          icon={Wrench}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {sortedSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-sans">
                        {skill.name}
                      </h3>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {skill.category}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getSkillLevelBadgeColor(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {skill.description}
                  </p>
                </div>

                {/* Progress Bar & Footer */}
                <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800/60 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-500 dark:text-slate-400">Proficiency</span>
                      <span className="text-indigo-600 dark:text-indigo-400">{skill.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(skill.dateLearned)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(skill)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Edit Skill"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteSkill(skill.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Delete Skill"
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
      <SkillForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingSkill(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingSkill}
      />
    </div>
  );
}
