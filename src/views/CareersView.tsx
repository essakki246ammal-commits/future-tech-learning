import React, { useMemo, useState } from 'react';
import { Bookmark, Briefcase, CheckCircle2, Compass, Info, MapPin, Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { CAREER_LISTINGS } from '../data/platformData';

const ROLE_TYPES = ['All', 'Internship', 'Full-Time', 'Fellowship'] as const;
const WORK_MODES = ['All', 'Remote', 'Hybrid', 'On-Site'] as const;

export const CareersView: React.FC = () => {
  const { appliedJobIds, applyToDemoJob, savedJobIds, toggleSaveJob, navigate } = usePlatform();
  const [roleFilter, setRoleFilter] = useState<(typeof ROLE_TYPES)[number]>('All');
  const [modeFilter, setModeFilter] = useState<(typeof WORK_MODES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREER_LISTINGS.filter((job) => {
      const matchesRole = roleFilter === 'All' || job.roleType === roleFilter;
      const matchesMode = modeFilter === 'All' || job.workMode === modeFilter;
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.requiredSkills.some((s) => s.toLowerCase().includes(q));
      return matchesRole && matchesMode && matchesSearch;
    });
  }, [roleFilter, modeFilter, searchQuery]);

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-sm font-medium text-cyan-300">Career Launchpad</p>
        <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Internships, Fellowships & Early-Career Roles
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Explore eligibility requirements, core technical expectations, and tailored portfolio advice for student-friendly roles.
        </p>

        {/* Explicit Demo Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-500/30 bg-cyan-950/25 p-4 text-sm text-cyan-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
          <p>
            <strong className="font-semibold text-white">Demo Career Board:</strong> All company openings, stipends, and application buttons on this page are clearly labeled sample listings built for career exploration and mock application practice.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filter by role type"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1226] p-1"
          >
            {ROLE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setRoleFilter(type)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  roleFilter === type
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by work mode"
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1226] p-1"
          >
            {WORK_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setModeFilter(mode)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  modeFilter === mode
                    ? 'bg-slate-800 text-cyan-300'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-80">
          <label htmlFor="careers-search" className="sr-only">
            Search internships and jobs
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id="careers-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, or skill..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#0B1226] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
            />
          </div>
        </div>
      </div>

      {/* Main Content Split: Listings + Career Guidance */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {filteredListings.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">No demo listings match</p>
              <button
                type="button"
                onClick={() => {
                  setRoleFilter('All');
                  setModeFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredListings.map((job) => {
              const hasApplied = appliedJobIds.includes(job.id);
              const isSaved = savedJobIds.includes(job.id);

              return (
                <article
                  key={job.id}
                  className="rounded-xl border border-slate-800 bg-[#0B1226] p-6 transition-colors hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-cyan-300">
                        Demo Listing · {job.roleType} · {job.workMode}
                      </p>
                      <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                        {job.title}
                      </h2>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-100">
                          <Briefcase className="h-3.5 w-3.5 text-violet-400" />
                          {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono text-sm font-semibold text-white tabular-nums">
                        {job.stipendOrSalary}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">Apply by {job.deadline}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{job.description}</p>

                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-4 text-xs sm:grid-cols-2">
                    <div>
                      <p className="font-semibold text-slate-200">Eligibility</p>
                      <p className="mt-1 text-slate-400">{job.eligibility}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200">Required Skills</p>
                      <p className="mt-1 text-slate-400">{job.requiredSkills.join(' · ')}</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg bg-[#080E1E] p-3.5 text-xs text-slate-300">
                    <span className="font-semibold text-cyan-300">Career Guidance: </span>
                    {job.careerGuidance}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSaveJob(job.id)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isSaved
                          ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200'
                          : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>{isSaved ? 'Saved' : 'Save Role'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => applyToDemoJob(job.id)}
                      disabled={hasApplied}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity ${
                        hasApplied
                          ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-200 cursor-default'
                          : 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90'
                      }`}
                    >
                      {hasApplied ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Demo Application Sent</span>
                        </>
                      ) : (
                        <span>Apply (Demo)</span>
                      )}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Career Guidance Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex items-center gap-2 text-cyan-300">
              <Compass className="h-4 w-4" />
              <h2 className="font-display text-lg font-bold text-white">
                College Career Playbook
              </h2>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div className="border-b border-slate-800/80 pb-4">
                <h3 className="font-semibold text-white">01. Proof Over Buzzwords</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Recruiters scan for 2–3 deployed projects with architecture diagrams, benchmarks, and clear problem statements rather than long keyword lists.
                </p>
              </div>
              <div className="border-b border-slate-800/80 pb-4">
                <h3 className="font-semibold text-white">02. Quantify Impact</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Frame resume bullets with concrete engineering outcomes—latency reduction, test coverage percentage, or usability task completion gains.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-white">03. Pair Roadmaps with Projects</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Align your SkillSphere learning roadmap directly with the technical stack required by your target internship cohort.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="w-full rounded-lg bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
              >
                Build Portfolio Projects
              </button>
              <button
                type="button"
                onClick={() => navigate('roadmaps')}
                className="w-full rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-300 hover:border-cyan-500/40 hover:text-white transition-colors"
              >
                Review Learning Roadmaps
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-6">
            <h3 className="font-display text-base font-bold text-white">Your Demo Activity</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Saved Opportunities</dt>
                <dd className="font-mono font-semibold text-white tabular-nums">
                  {savedJobIds.length}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Demo Applications Sent</dt>
                <dd className="font-mono font-semibold text-cyan-300 tabular-nums">
                  {appliedJobIds.length}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
};
