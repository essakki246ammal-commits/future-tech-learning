import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { PageId } from '../types';

export const Footer: React.FC = () => {
  const { navigate } = usePlatform();

  const linkGroups: { heading: string; items: { label: string; page: PageId; skillId?: string }[] }[] = [
    {
      heading: 'Platform',
      items: [
        { label: 'Explore Skills', page: 'skills' },
        { label: 'Learning Roadmaps', page: 'roadmaps' },
        { label: 'Student Projects', page: 'projects' },
        { label: 'Certificates', page: 'certificates' },
      ],
    },
    {
      heading: 'Popular Tracks',
      items: [
        { label: 'Web Development', page: 'skill-detail', skillId: 'web-development' },
        { label: 'Artificial Intelligence', page: 'skill-detail', skillId: 'artificial-intelligence' },
        { label: 'Machine Learning', page: 'skill-detail', skillId: 'machine-learning' },
        { label: 'Cloud Computing', page: 'skill-detail', skillId: 'cloud-computing' },
      ],
    },
    {
      heading: 'Careers & Community',
      items: [
        { label: 'Internships & Jobs', page: 'careers' },
        { label: 'Student Dashboard', page: 'dashboard' },
        { label: 'About SkillSphere', page: 'about' },
        { label: 'Contact & Advising', page: 'contact' },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-800/80 bg-[#050914] text-slate-400">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-cyan-300 transition-colors"
            >
              SkillSphere
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Explore Skills, Build Your Future. Structured career roadmaps, real-world engineering projects, and verified demo credentials designed for ambitious college students.
            </p>
            <p className="mt-5 text-xs text-slate-500">
              Built for university cohorts, self-starters, and emerging engineering talent.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {linkGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="font-display text-sm font-semibold text-white">{group.heading}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.items.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => navigate(link.page, link.skillId)}
                        className="text-left text-slate-400 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SkillSphere Education Inc. All rights reserved.</p>
          <p>Sample internships & certificates are clearly labeled as interactive demo records.</p>
        </div>
      </div>
    </footer>
  );
};
