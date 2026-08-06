import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';

export default function InternshipForm({ isOpen, onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    duration: '',
    skillsUsed: '',
    certificateUrl: '',
    description: '',
    location: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        skillsUsed: Array.isArray(initialData.skillsUsed)
          ? initialData.skillsUsed.join(', ')
          : initialData.skillsUsed || '',
      });
    } else {
      setFormData({
        company: '',
        position: '',
        duration: '',
        skillsUsed: '',
        certificateUrl: '',
        description: '',
        location: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const errs = {};
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.position.trim()) errs.position = 'Position title is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const skillsArray = formData.skillsUsed
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    onSubmit({
      ...formData,
      skillsUsed: skillsArray,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Internship' : 'Add New Internship'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Company *
            </label>
            <input
              type="text"
              placeholder="e.g. CloudScale Systems"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="glass-input w-full"
            />
            {errors.company && <p className="text-xs text-rose-500 mt-1">{errors.company}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Position / Role *
            </label>
            <input
              type="text"
              placeholder="e.g. Software Engineering Intern"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="glass-input w-full"
            />
            {errors.position && <p className="text-xs text-rose-500 mt-1">{errors.position}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Duration
            </label>
            <input
              type="text"
              placeholder="Jun 2025 - Aug 2025 (3 mos)"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="glass-input w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Location
            </label>
            <input
              type="text"
              placeholder="San Francisco, CA (Hybrid)"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="glass-input w-full"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Skills Used (comma separated)
          </label>
          <input
            type="text"
            placeholder="React, TypeScript, Node.js, GraphQL"
            value={formData.skillsUsed}
            onChange={(e) => setFormData({ ...formData, skillsUsed: e.target.value })}
            className="glass-input w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Certificate / Reference Link
          </label>
          <input
            type="url"
            placeholder="https://company.com/verify/internship"
            value={formData.certificateUrl}
            onChange={(e) => setFormData({ ...formData, certificateUrl: e.target.value })}
            className="glass-input w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Key Contributions & Description
          </label>
          <textarea
            rows="3"
            placeholder="Brief overview of responsibilities, achievements, and impact..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="glass-input w-full"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all"
          >
            {initialData ? 'Update Internship' : 'Add Internship'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
