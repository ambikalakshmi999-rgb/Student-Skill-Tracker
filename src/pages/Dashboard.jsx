import React from 'react';
import {
  Wrench,
  Code2,
  Award,
  Briefcase,
  TrendingUp,
  Flame,
  Clock,
  Activity,
  PieChart as PieIcon,
  BarChart2,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import StatCard from '../components/ui/StatCard';
import SkillCategoryChart from '../components/analytics/SkillCategoryChart';
import ActivityChart from '../components/analytics/ActivityChart';
import TechDistChart from '../components/analytics/TechDistChart';
import { calculateOverallProgress, calculateStreak, formatDate } from '../utils/formatters';

export default function Dashboard() {
  const { skills, projects, certifications, internships, activityLog } = useData();

  const progressPct = calculateOverallProgress(skills);
  const streak = calculateStreak(activityLog);

  return (
    <div className="space-y-8 pb-10">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Activity dashboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Counts come from the records saved in this notebook.
          </p>
        </div>
      </div>

      {/* Top 6 Summary Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <StatCard
          title="Total Skills"
          value={skills.length}
          subtitle={`${new Set(skills.map((skill) => skill.category)).size} categories`}
          icon={Wrench}
          color="indigo"
        />
        <StatCard
          title="Total Projects"
          value={projects.length}
          subtitle={`${projects.filter((p) => p.status === 'Completed').length} Completed`}
          icon={Code2}
          color="purple"
        />
        <StatCard
          title="Certifications"
          value={certifications.length}
          subtitle="Recorded certificates"
          icon={Award}
          color="amber"
        />
        <StatCard
          title="Internships"
          value={internships.length}
          subtitle="Industry experience"
          icon={Briefcase}
          color="emerald"
        />
        <StatCard
          title="Average progress"
          value={`${progressPct}%`}
          subtitle="Mean of your skill estimates"
          icon={TrendingUp}
          color="cyan"
        />
        <StatCard
          title="Learning Streak"
          value={`${streak} ${streak === 1 ? 'day' : 'days'}`}
          subtitle="Consecutive days with an edit"
          icon={Flame}
          color="rose"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Category Bar Chart */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Skills by Category
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">{skills.length} Skills Total</span>
          </div>
          <SkillCategoryChart skills={skills} />
        </div>

        {/* Tech Stack Distribution Pie Chart */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-purple-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Technology Usage
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">Top Technologies</span>
          </div>
          <TechDistChart projects={projects} />
        </div>
      </div>

      {/* Monthly Activity Area Chart & Recent Activities Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Activity Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Edits by month
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">Last six months</span>
          </div>
          <ActivityChart activityLog={activityLog} />
        </div>

        {/* Recent Activities Feed */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <Clock className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Recent Activities
            </h3>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {activityLog.length === 0 && <p className="text-sm text-slate-500">Your edits will appear here.</p>}
            {activityLog.slice(0, 7).map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60"
              >
                <div className="w-2 h-2 mt-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {act.action}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-1">{act.item}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {formatDate(act.date)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
