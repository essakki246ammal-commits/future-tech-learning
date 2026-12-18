import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SKILLS_CATALOG } from '../data/platformData';
import { DifficultyLevel, SkillCluster } from '../types';
import { SkillIllustration } from '../components/SkillIllustration';

const CLUSTERS: SkillCluster[] = [
  'All',
  'Software Engineering',
  'AI & Data',
  'Design & Growth',
  'Cloud & Security',
];

const DIFFICULTIES: ('All' | DifficultyLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const ExploreSkillsView: React.FC = () => {
  const {
    globalSearchQuery,
    setGlobalSearchQuery,
    navigate,
    enrolledCourseIds,
    enrollInCourse,
    getCourseProgress,
  } = usePlatform();

  const [selectedCluster, setSelectedCluster] = useState<SkillCluster>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | DifficultyLevel>('All');

  const filteredSkills = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    return SKILLS_CATALOG.filter((skill) => {
      const matchesCluster = selectedCluster === 'All' || skill.cluster === selectedCluster;
      const matchesDifficulty =
        selectedDifficulty === 'All' || skill.difficulty === selectedDifficulty;
      const matchesSearch =
        !q ||
        skill.title.toLowerCase().includes(q) ||
        skill.tagline.toLowerCase().includes(q) ||
        skill.tools.some((t) => t.toLowerCase().includes(q)) ||
        skill.cluster.toLowerCase().includes(q);
      return matchesCluster && matchesDifficulty && matchesSearch;
    });
  }, [globalSearchQuery, selectedCluster, selectedDifficulty]);

  const resetFilters = () => {
    setGlobalSearchQuery('');
    setSelectedCluster('All');
    setSelectedDifficulty('All');
  };

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">Explore Skills Catalog</p>
          <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            10 Industry-Focused Learning Tracks
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Filter by engineering domain, difficulty, or technology stack. Open any skill to explore its complete syllabus and enroll directly into your dashboard.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full lg:w-96">
          <label htmlFor="skills-catalog-search" className="sr-only">
            Search skills or tools
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id="skills-catalog-search"
              type="text"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Filter by skill, language, or tool..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#0B1226] py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
            />
            {globalSearchQuery && (
              <button
                type="button"
                onClick={() => setGlobalSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter by domain"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B1226] p-1"
        >
          {CLUSTERS.map((cluster) => (
            <button
              key={cluster}
              type="button"
              onClick={() => setSelectedCluster(cluster)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCluster === cluster
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              {cluster}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter by difficulty"
            className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1226] p-1"
          >
            {DIFFICULTIES.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedDifficulty(level)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedDifficulty === level
                    ? 'bg-slate-800 text-cyan-300'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-400 tabular-nums">
            Showing {filteredSkills.length} of {SKILLS_CATALOG.length} tracks
          </p>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredSkills.length === 0 ? (
        <div className="mt-12 rounded-xl border border-slate-800 bg-[#0B1226] p-10 text-center">
          <p className="font-display text-lg font-semibold text-white">No matching skill tracks found</p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search filter or exploring all engineering and design categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredSkills.map((skill) => {
            const isEnrolled = enrolledCourseIds.includes(skill.id);
            const progress = getCourseProgress(skill.id);

            return (
              <article
                key={skill.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0B1226] transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan-500/40"
              >
                <SkillIllustration skill={skill} className="h-40 w-full shrink-0" />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {skill.cluster} · {skill.difficulty}
                    </span>
                    <span className="font-mono tabular-nums text-slate-300">
                      {skill.duration}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {skill.title}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                    {skill.tagline}
                  </p>

                  <p className="mt-4 text-xs text-slate-400">
                    Tools: {skill.tools.slice(0, 4).join(' · ')}
                  </p>

                  {isEnrolled && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                        <span className="inline-flex items-center gap-1 font-medium text-cyan-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Enrolled
                        </span>
                        <span className="font-mono text-slate-200 tabular-nums">{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => navigate('skill-detail', skill.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap"
                    >
                      <span>View Skill Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    {!isEnrolled ? (
                      <button
                        type="button"
                        onClick={() => enrollInCourse(skill.id)}
                        className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                      >
                        Enroll
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate('skill-detail', skill.id)}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/40 whitespace-nowrap shrink-0"
                      >
                        Continue
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
