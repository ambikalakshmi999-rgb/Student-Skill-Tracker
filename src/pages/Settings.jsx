import React, { useRef } from 'react';
import {
  Sun,
  Moon,
  Download,
  Upload,
  RefreshCw,
  Sliders,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { validateExportImportJSON } from '../utils/formatters';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const {
    profile,
    skills,
    projects,
    certifications,
    internships,
    achievements,
    activityLog,
    resetAllData,
    importJSONData,
  } = useData();

  const { addToast } = useToast();
  const fileInputRef = useRef(null);

  // Handle JSON Export
  const handleExportJSON = () => {
    const backupData = {
      version: '1.0.0',
      exportDate: new Date().toISOString(),
      profile,
      skills,
      projects,
      certifications,
      internships,
      achievements,
      activityLog,
    };

    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(backupData, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute(
      'download',
      `student_skill_tracker_backup_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast('Backup JSON downloaded successfully!', 'success');
  };

  // Handle JSON Import
  const handleFileImport = (e) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (validateExportImportJSON(parsed)) {
            importJSONData(parsed);
          } else {
            addToast('Invalid JSON file format. Missing required collections.', 'error');
          }
        } catch (err) {
          addToast('Failed to parse JSON file.', 'error');
        }
      };
    }
  };

  return (
    <div className="space-y-8 max-w-4xl pb-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
          Preferences & Data Management
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Customize UI theme, backup portfolio database, or restore default state.
        </p>
      </div>

      {/* Theme Settings Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <Sliders className="w-5 h-5 text-indigo-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Appearance & Mode
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Color Theme
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Switch between Light Mode and Dark Mode interface themes.
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-500 transition-all font-medium text-xs"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Backup & Data Controls Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <Download className="w-5 h-5 text-purple-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Data Backup & Portability
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Export */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <Download className="w-4 h-4 text-indigo-500" />
              Export Backup JSON
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Download your complete portfolio state (skills, projects, certifications, internships) as a local JSON file.
            </p>
            <button
              onClick={handleExportJSON}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download JSON Backup</span>
            </button>
          </div>

          {/* Import */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <Upload className="w-4 h-4 text-purple-500" />
              Import Backup JSON
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Restore portfolio records from a previously exported `.json` file backup.
            </p>
            <input
              type="file"
              ref={fileInputRef}
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition-all shadow-md"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Select File to Import</span>
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone: Reset Data */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-rose-500/20 bg-rose-500/5 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-rose-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Reset System Data
          </h2>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Resetting will restore default sample data across all modules (Skills, Projects, Certifications, Internships, Achievements, and Profile).
        </p>
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to reset all data to default sample data?')) {
              resetAllData();
            }
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-all shadow-lg shadow-rose-500/25"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset to Default Sample Data</span>
        </button>
      </div>
    </div>
  );
}
