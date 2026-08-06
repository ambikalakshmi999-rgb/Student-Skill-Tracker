import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Award, ExternalLink, ShieldCheck, Edit2, Trash2, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import CertForm from '../components/forms/CertForm';
import EmptyState from '../components/ui/EmptyState';
import { formatDate } from '../utils/formatters';

export default function Certifications() {
  const { certifications, addCertification, updateCertification, deleteCertification } = useData();

  const [search, setSearch] = useState('');
  const [selectedOrg, setSelectedOrg] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);

  const orgs = ['All', ...new Set(certifications.map((c) => c.organization))];

  const filteredCerts = certifications.filter((cert) => {
    const matchesSearch =
      cert.name.toLowerCase().includes(search.toLowerCase()) ||
      cert.organization.toLowerCase().includes(search.toLowerCase()) ||
      (cert.credentialId && cert.credentialId.toLowerCase().includes(search.toLowerCase()));

    const matchesOrg = selectedOrg === 'All' || cert.organization === selectedOrg;
    return matchesSearch && matchesOrg;
  });

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data) => {
    if (editingCert) {
      updateCertification(editingCert.id, data);
    } else {
      addCertification(data);
    }
    setEditingCert(null);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Certifications & Badges ({certifications.length})
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Store verified industry credentials, cloud badges, and exam scores.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCert(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certification</span>
        </button>
      </div>

      {/* Control Bar */}
      <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4 border border-slate-200/80 dark:border-slate-800">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search certifications by title, organization, or credential ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pl-10 w-full text-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <select
            value={selectedOrg}
            onChange={(e) => setSelectedOrg(e.target.value)}
            className="glass-input text-sm w-full md:w-52"
          >
            {orgs.map((o) => (
              <option key={o} value={o}>
                Organization: {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Certifications Grid */}
      {filteredCerts.length === 0 ? (
        <EmptyState
          title="No certifications found"
          description="Try adjusting your filter parameters or add your first certification credential."
          actionText="Add Certification"
          onAction={() => {
            setEditingCert(null);
            setIsFormOpen(true);
          }}
          icon={Award}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredCerts.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-sans">
                        {cert.name}
                      </h3>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                        {cert.organization}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500">Credential ID:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200">
                        {cert.credentialId || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500">Issued On:</span>
                      <span>{formatDate(cert.issueDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-500">Valid Until:</span>
                      <span>{formatDate(cert.expiryDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Link & Actions */}
                <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline mr-2"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      onClick={() => handleEdit(cert)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Edit Certification"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteCertification(cert.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Delete Certification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal Form */}
      <CertForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCert(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingCert}
      />
    </div>
  );
}
