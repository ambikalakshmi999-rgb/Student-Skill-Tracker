import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';
import SearchModal from '../ui/SearchModal';
import EmailVerificationBanner from '../ui/EmailVerificationBanner';

export default function Layout({ children }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-[#f8f8f4] dark:bg-[#101817] text-slate-900 dark:text-slate-100">
      <Navbar
        onMobileMenuToggle={() => setIsMobileOpen((prev) => !prev)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Email Verification Notice Banner */}
      <EmailVerificationBanner />

      {/* Main Workspace Body */}
      <div className="flex flex-1 relative z-10">
        <Sidebar
          isMobileOpen={isMobileOpen}
          onMobileClose={() => setIsMobileOpen(false)}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Breadcrumbs />
          {children}
        </main>
      </div>

      {/* Global Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onOpen={() => setIsSearchOpen(true)}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
