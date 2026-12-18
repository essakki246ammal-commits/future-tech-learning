import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageId } from '../types';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Explore Skills' },
  { id: 'roadmaps', label: 'Learning Roadmaps' },
  { id: 'projects', label: 'Projects' },
  { id: 'careers', label: 'Internships & Jobs' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { activePage, navigate } = usePlatform();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: PageId) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  const isSkillActive = activePage === 'skills' || activePage === 'skill-detail';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060B19]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md py-1"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient id="ssLogoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#ssLogoGrad)" />
            <path
              d="M16 7.5L23.5 11.75V20.25L16 24.5L8.5 20.25V11.75L16 7.5Z"
              stroke="#FFFFFF"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="16" r="2.75" fill="#FFFFFF" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            SkillSphere
          </span>
        </button>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'skills' ? isSkillActive : activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(activePage === 'dashboard' ? 'skills' : 'dashboard')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {activePage === 'dashboard' ? 'Browse Courses' : 'Get Started'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2.5 text-slate-200 hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-800 bg-[#0A1128] px-4 py-4">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === 'skills' ? isSkillActive : activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-left transition-colors ${
                    isActive
                      ? 'bg-slate-800/90 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-cyan-400">Active</span>}
                </button>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-slate-800 sm:hidden">
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Open Student Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
