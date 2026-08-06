import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  Wrench,
  Code2,
  Award,
  Briefcase,
  Trophy,
  User,
  Settings,
  Info,
  Lock,
  X,
} from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Skills', path: '/skills', icon: Wrench },
  { name: 'Projects', path: '/projects', icon: Code2 },
  { name: 'Certifications', path: '/certifications', icon: Award },
  { name: 'Internships', path: '/internships', icon: Briefcase },
  { name: 'Achievements', path: '/achievements', icon: Trophy },
  { name: 'Profile', path: '/profile', icon: User },
  { name: 'Authentication', path: '/auth', icon: Lock },
  { name: 'Settings', path: '/settings', icon: Settings },
  { name: 'About', path: '/about', icon: Info },
];

export default function Sidebar({ isMobileOpen, onMobileClose }) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 md:top-16 left-0 z-40 h-full md:h-[calc(100vh-4rem)] w-64 glass-panel bg-white/80 dark:bg-[#080c14]/90 border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Mobile Header Close */}
        <div className="p-4 flex items-center justify-between md:hidden border-b border-slate-200 dark:border-slate-800">
          <span className="font-bold text-slate-800 dark:text-slate-200">Navigation Menu</span>
          <button
            onClick={onMobileClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links Navigation */}
        <nav className="p-3 space-y-1.5 overflow-y-auto flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer Widget */}
        <div className="p-4 m-3 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-center">
          <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Firebase Auth Enabled
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Student Skill Tracker
          </p>
        </div>
      </aside>
    </>
  );
}
