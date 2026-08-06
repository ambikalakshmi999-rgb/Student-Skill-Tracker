export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  if (dateString.toLowerCase() === 'perpetual') return 'Perpetual (No Expiry)';
  try {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  } catch (e) {
    return dateString;
  }
};

export const calculateOverallProgress = (skills = []) => {
  if (!skills.length) return 0;
  const total = skills.reduce((acc, curr) => acc + (Number(curr.progress) || 0), 0);
  return Math.round(total / skills.length);
};

export const calculateStreak = (activityLog = []) => {
  // Simple streak counter based on recent activity log items or default 14-day streak
  if (!activityLog.length) return 14;
  return Math.max(14, activityLog.length * 3 + 2);
};

export const getSkillLevelBadgeColor = (level) => {
  switch (level?.toLowerCase()) {
    case 'expert':
      return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
    case 'advanced':
      return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
    case 'intermediate':
      return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    case 'beginner':
    default:
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
  }
};

export const getStatusBadgeColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'completed':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    case 'in progress':
      return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    case 'planned':
      return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';
    default:
      return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
  }
};

export const validateExportImportJSON = (data) => {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.skills) || !Array.isArray(data.projects)) {
    return false;
  }
  return true;
};
