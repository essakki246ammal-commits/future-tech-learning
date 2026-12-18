import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { ABOUT_STUDIO_IMAGE, PLATFORM_METRICS } from '../data/platformData';

export const AboutView: React.FC = () => {
  const { navigate } = usePlatform();
  const [imgFailed, setImgFailed] = useState(false);

  const pillars = [
    {
      index: '01.',
      title: 'Curriculum Built Around Hiring Rubrics',
      description:
        'Traditional university lectures explain theory; hiring managers test execution. Every SkillSphere track pairs foundational depth with production engineering standards.',
    },
    {
      index: '02.',
      title: 'Learn by Shipping Real Artifacts',
      description:
        'Rather than watching endless passive videos, students complete concrete software, ML, security, and Figma deliverables designed for technical portfolio reviews.',
    },
    {
      index: '03.',
      title: 'Transparent Career Roadmaps',
      description:
        'Students should never guess what to learn next. Our beginner-to-advanced roadmaps break complex roles into clear weekly milestones and measurable readiness.',
    },
  ];

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Split Mission Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 border-b border-slate-800/80 pb-12 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-cyan-300">About SkillSphere</p>
          <h1 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Bridging the Gap Between Campus Theory and Tech Careers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            SkillSphere was created to give every college student—regardless of campus location or network—a structured, startup-grade environment to learn in-demand technical skills, build verifiable projects, and prepare confidently for internships and graduate engineering roles.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('skills')}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              <span>Explore Skill Tracks</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="rounded-lg border border-slate-700 bg-[#0B1226] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-500/40 hover:text-white"
            >
              Partner With Us
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1226] min-h-[260px] lg:h-full">
            {!imgFailed ? (
              <img
                src={ABOUT_STUDIO_IMAGE}
                alt="SkillSphere collaborative university mentorship and design lab at twilight"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F1B3D] to-[#0B2A3C] p-8">
                <p className="font-display text-xl font-bold text-white">SkillSphere Campus Studio</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B19]/80 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="mt-10 grid grid-cols-1 gap-6 border-b border-slate-800/80 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_METRICS.map((item) => (
          <div key={item.label}>
            <p className="font-display text-3xl font-bold text-white tabular-nums">{item.value}</p>
            <p className="mt-1 text-sm text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Educational Pillars */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          How SkillSphere Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-xl border border-slate-800 bg-[#0B1226] p-6"
            >
              <p className="font-mono text-sm font-semibold text-cyan-300">{pillar.index}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* University & Student Chapters */}
      <section className="mt-12 rounded-2xl border border-slate-800 bg-[#0B1226] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Built for Campus Chapters & Career Centers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Engineering clubs, design guilds, and university placement cells use SkillSphere roadmaps to run semester study cohorts, project hackathons, and resume review clinics.
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-300 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Cohort progress dashboards</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Industry project rubrics</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Downloadable demo credentials</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Role-specific interview prep</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => navigate('contact')}
            className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-90 whitespace-nowrap shrink-0"
          >
            Request Campus Partnership
          </button>
        </div>
      </section>
    </div>
  );
};
