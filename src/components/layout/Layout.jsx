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
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-slate-50 dark:bg-[#080c14] text-slate-900 dark:text-slate-100">
      {/* Background Decorative Gradient Blobs */}
      <div className="gradient-blob w-[500px] h-[500px] bg-indigo-600 top-[-100px] left-[-100px]" />
      <div className="gradient-blob w-[600px] h-[600px] bg-purple-600 top-[300px] right-[-150px]" />
      <div className="gradient-blob w-[450px] h-[450px] bg-cyan-600 bottom-[-100px] left-[200px]" />

      {/* Top Navbar */}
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

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Breadcrumbs />
          {children}
        </main>
      </div>

      {/* Global Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
