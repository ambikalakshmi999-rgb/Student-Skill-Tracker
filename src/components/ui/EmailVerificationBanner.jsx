import React, { useState } from 'react';
import { AlertTriangle, Mail, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function EmailVerificationBanner() {
  const { currentUser, isGuest, resendVerificationEmail } = useAuth();
  const [sending, setSending] = useState(false);

  if (!currentUser || isGuest || currentUser.emailVerified) {
    return null;
  }

  const handleResend = async () => {
    setSending(true);
    await resendVerificationEmail();
    setSending(false);
  };

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-3 text-xs text-amber-800 dark:text-amber-300 flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
        <span>
          Email verification pending for <strong className="font-semibold">{currentUser.email}</strong>. Please check your inbox.
        </span>
      </div>

      <button
        onClick={handleResend}
        disabled={sending}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-900 dark:text-amber-200 font-semibold transition-colors flex-shrink-0"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${sending ? 'animate-spin' : ''}`} />
        <span>Resend Verification Email</span>
      </button>
    </div>
  );
}
