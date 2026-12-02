export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  if (dateString.toLowerCase() === 'perpetual') return 'Perpetual (No Expiry)';
  try {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const date = /^\d{4}-\d{2}-\d{2}$/.test(dateString) ? new Date(dateString + 'T12:00:00') : new Date(dateString);
    return date.toLocaleDateString(undefined, options);
  } catch (e) {
    return dateString;
  }
};

export const calculateOverallProgress = (skills = []) => {
  if (!skills.length) return 0;
  const total = skills.reduce((acc, curr) => acc + (Number(curr.progress) || 0), 0);
  return Math.round(total / skills.length);
};

export function calendarDay(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function calculateStreak(activityLog = [], now = new Date()) {
  const dates = new Set(activityLog.map((entry) => entry.date));
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  if (!dates.has(calendarDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (dates.has(calendarDay(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function monthlyEntryCounts(activityLog = [], now = new Date()) {
  const counts = new Map();
  for (const { date } of activityLog) {
    if (typeof date !== 'string') continue;
    const month = date.slice(0, 7);
    counts.set(month, (counts.get(month) || 0) + 1);
  }
  return Array.from({ length: 6 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return {
      month: date.toLocaleDateString(undefined, { month: 'short' }),
      entries: counts.get(calendarDay(date).slice(0, 7)) || 0,
    };
  });
}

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
