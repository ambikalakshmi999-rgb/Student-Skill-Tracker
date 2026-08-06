import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  Wrench,
  Code2,
  Award,
  Briefcase,
  Trophy,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { calculateOverallProgress } from '../utils/formatters';

export default function Home() {
  const { skills, projects, certifications, internships, achievements, profile } = useData();
  const overallProgress = calculateOverallProgress(skills);

  const stats = [
    { label: 'Skills Tracked', val: skills.length, icon: Wrench, color: 'from-indigo-500 to-indigo-600' },
    { label: 'Projects Built', val: projects.length, icon: Code2, color: 'from-purple-500 to-purple-600' },
    { label: 'Certificates Earned', val: certifications.length, icon: Award, color: 'from-amber-500 to-amber-600' },
    { label: 'Internships Worked', val: internships.length, icon: Briefcase, color: 'from-emerald-500 to-emerald-600' },
  ];

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Banner Section */}
      <div className="relative rounded-3xl glass-panel p-8 sm:p-12 overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-gradient-to-b from-white/90 via-indigo-50/30 to-white/90 dark:from-slate-900/90 dark:via-indigo-950/20 dark:to-slate-900/90">
        <div className="max-w-3xl space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>Smart Student Portfolio & Skill Ecosystem</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight font-sans"
          >
            Elevate & Showcase Your <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">Tech Mastery</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Welcome back, <strong className="text-indigo-600 dark:text-indigo-400">{profile.name}</strong>! Track your engineering skills, catalog projects, store verified credentials, record internships, and visualize learning milestones in one unified Notion & GitHub-style workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xl shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/skills"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl glass-card text-slate-800 dark:text-slate-200 font-semibold hover:border-indigo-500/50 transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <Wrench className="w-4 h-4 text-indigo-500" />
              <span>Manage Skills ({skills.length})</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Metric Counters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((st, i) => {
          const Icon = st.icon;
          return (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="glass-card p-6 rounded-2xl flex items-center justify-between border border-slate-200/80 dark:border-slate-800"
            >
              <div>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-sans">
                  {st.val}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {st.label}
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${st.color} text-white shadow-lg`}>
                <Icon className="w-6 h-6" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress & Overall Status Highlight */}
      <div className="glass-card p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 items-center border border-slate-200/80 dark:border-slate-800">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm">
            <TrendingUp className="w-5 h-5" />
            <span>Overall Competency Score</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Your Learning Journey is {overallProgress}% Complete
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Based on your logged proficiency levels across {skills.length} core technical domains. Keep building projects and earning industry credentials to reach Expert status!
          </p>

          <div className="w-full bg-slate-200 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${overallProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full"
            />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 text-center space-y-2">
          <GraduationCap className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <h4 className="font-bold text-slate-900 dark:text-slate-100">{profile.college}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">{profile.branch}</p>
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-full mt-2">
            {profile.year}
          </span>
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Complete Portfolio Management Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/skills" className="glass-card glass-card-hover p-6 rounded-2xl space-y-3 block">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Skills Tracker</h3>
            <p className="text-xs text-slate-500 line-clamp-2">
              Categorize skills by Frontend, Backend, DevOps, AI/ML. Track percentage completion & proficiency ratings.
            </p>
          </Link>

          <Link to="/projects" className="glass-card glass-card-hover p-6 rounded-2xl space-y-3 block">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Project Showcase</h3>
            <p className="text-xs text-slate-500 line-clamp-2">
              Catalog full-stack projects with live demo URLs, GitHub repositories, tech stack tags, and status trackers.
            </p>
          </Link>

          <Link to="/certifications" className="glass-card glass-card-hover p-6 rounded-2xl space-y-3 block">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Certifications Vault</h3>
            <p className="text-xs text-slate-500 line-clamp-2">
              Store AWS, Meta, Google, and CNCF certificates with credential IDs and direct verification URLs.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
