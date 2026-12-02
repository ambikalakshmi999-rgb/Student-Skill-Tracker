import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { monthlyEntryCounts } from '../../utils/formatters';

export default function ActivityChart({ activityLog }) {
  const months = monthlyEntryCounts(activityLog);
  if (months.every((month) => month.entries === 0)) {
    return <p className="py-12 text-sm text-slate-500">No edits recorded in the last six months.</p>;
  }
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={months} margin={{ top: 10, left: -20, right: 10 }}>
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
          <Tooltip />
          <Bar dataKey="entries" name="Recorded edits" fill="#488674" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
