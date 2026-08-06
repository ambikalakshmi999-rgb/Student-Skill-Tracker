import React from 'react';
import {
  GraduationCap,
  Sparkles,
  Keyboard,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Cpu,
} from 'lucide-react';

export default function About() {
  const techStack = [
    { name: 'React 18', category: 'Frontend Framework' },
    { name: 'Vite 5', category: 'Build Tool & Dev Server' },
    { name: 'Tailwind CSS', category: 'Styling & Design System' },
    { name: 'React Router v6', category: 'Navigation Routing' },
    { name: 'Recharts', category: 'Analytics & Visualizations' },
    { name: 'Framer Motion', category: 'Smooth Micro-Animations' },
    { name: 'Lucide React', category: 'Modern Icon Suite' },
    { name: 'LocalStorage', category: 'Browser Data Persistence' },
  ];

  const shortcuts = [
    { key: 'Ctrl + K / Cmd + K', action: 'Open Global Quick Search Modal' },
    { key: 'Esc', action: 'Close Modal or Quick Search' },
    { key: 'Tab', action: 'Navigate accessible focus elements' },
  ];

  return (
    <div className="space-y-8 max-w-4xl pb-10">
      {/* Hero Box */}
      <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
          About Student Skill Tracker
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Student Skill Tracker is a modern, production-grade web application engineered for computer science and engineering students. It simplifies portfolio management by providing structured modules for tracking technical skills, software projects, verified certifications, internship experience, and competition achievements.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <Cpu className="w-5 h-5 text-indigo-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Technology Stack & Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-1"
            >
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{tech.name}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{tech.category}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Keyboard Shortcuts Reference Table */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <Keyboard className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Keyboard Shortcuts
          </h2>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {shortcuts.map((sc) => (
            <div key={sc.key} className="py-3 flex justify-between items-center text-sm">
              <span className="text-slate-600 dark:text-slate-400">{sc.action}</span>
              <kbd className="px-2.5 py-1 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded font-mono text-xs font-semibold border border-slate-300 dark:border-slate-700">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
