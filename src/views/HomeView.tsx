import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  HERO_IMAGE,
  LEARNING_ROADMAPS,
  PLATFORM_METRICS,
  SKILLS_CATALOG,
  TESTIMONIALS,
} from '../data/platformData';
import { SkillIllustration } from '../components/SkillIllustration';

export const HomeView: React.FC = () => {
  const { navigate, setGlobalSearchQuery, enrolledCourseIds, completedMilestones } = usePlatform();
  const [searchInput, setSearchInput] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalSearchQuery(searchInput.trim());
    navigate('skills');
  };

  const quickSearchTerms = ['Artificial Intelligence', 'Web Development', 'Python', 'UI/UX Design', 'Cybersecurity'];

  return (
    <div className="view-enter">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#0A132C] via-[#070E22] to-[#060B19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-1/6 h-80 w-80 rounded-full bg-cyan-500/12 blur-3xl"
        />

        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left Copy & Search */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-cyan-300">
                SkillSphere · Career Launchpad for College Students
              </p>

              <h1 className="headline-balance mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Unlock Your Potential with{' '}
                <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                  SkillSphere
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Master industry-ready engineering, AI, design, and cloud skills through guided roadmaps, real-world student projects, and verified portfolio credentials.
              </p>

              {/* Functional Search Bar */}
              <form onSubmit={handleSearchSubmit} className="mt-7 max-w-xl">
                <label htmlFor="home-skill-search" className="sr-only">
                  Search skills, technologies, or career tracks
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="home-skill-search"
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search Python, Web Dev, AI, Cybersecurity..."
                      className="w-full rounded-lg border border-slate-700/80 bg-[#0D1630] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400">
                <span>Popular searches:</span>
                {quickSearchTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setGlobalSearchQuery(term);
                      navigate('skills');
                    }}
                    className="text-slate-300 underline decoration-slate-700 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-400"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('roadmaps')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-500/50 hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Compass className="h-4 w-4 text-cyan-400" />
                  <span>Explore Learning Roadmaps</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
                >
                  View Student Dashboard ({enrolledCourseIds.length} active tracks)
                </button>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1630] min-h-[290px] lg:h-full">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="College students collaborating on software and AI projects inside a modern innovation lab"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F1B3D] via-[#131740] to-[#0B2A3C] p-8">
                    <div className="text-center">
                      <p className="font-display text-2xl font-bold text-white">SkillSphere Innovation Studio</p>
                      <p className="mt-2 text-sm text-slate-300">Collaborative Engineering & Career Tracks</p>
                    </div>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B19]/90 via-[#060B19]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium text-cyan-300">
                    Structured Curriculum · Mentor Rubrics · Portfolio Projects
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    From first line of code to internship offer readiness
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column KPI Proof Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PLATFORM_METRICS.map((metric) => (
              <div key={metric.label} className="py-1">
                <p className="font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skill Categories */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Popular Skill Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Choose from 10 specialized tracks engineered around modern industry workflows and college project rubrics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setGlobalSearchQuery('');
              navigate('skills');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore all 10 tracks</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKILLS_CATALOG.slice(0, 8).map((skill) => {
            const isEnrolled = enrolledCourseIds.includes(skill.id);
            return (
              <article
                key={skill.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B1226] transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan-500/40"
              >
                <SkillIllustration skill={skill} className="h-36 w-full shrink-0" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {skill.difficulty} · {skill.duration}
                    </span>
                    {isEnrolled && (
                      <span className="inline-flex items-center gap-1 font-medium text-cyan-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Enrolled
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {skill.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {skill.tagline}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                    <span className="tabular-nums">{skill.enrolledCount.toLocaleString()} learners</span>
                    <button
                      type="button"
                      onClick={() => navigate('skill-detail', skill.id)}
                      className="font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap"
                    >
                      View Syllabus →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Learning Paths */}
      <section className="border-y border-slate-800/70 bg-[#080F22]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Learning Roadmaps
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                Step-by-step sequences connecting core foundations, hands-on milestones, and capstone deliverables.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('roadmaps')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open full roadmaps</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {LEARNING_ROADMAPS.slice(0, 2).map((roadmap) => {
              const allMilestones = roadmap.stages.flatMap((s) => s.milestones);
              const doneCount = allMilestones.filter((m) =>
                completedMilestones.includes(m.id)
              ).length;
              const pct = Math.round((doneCount / allMilestones.length) * 100);

              return (
                <div
                  key={roadmap.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0C142B] p-6"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      {roadmap.targetRole} · {roadmap.duration} · {roadmap.difficulty}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {roadmap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {roadmap.description}
                    </p>

                    <div className="mt-5 space-y-2">
                      {roadmap.stages.map((stage) => (
                        <div
                          key={stage.stageNumber}
                          className="flex items-center justify-between border-b border-slate-800/70 py-2 text-sm last:border-b-0"
                        >
                          <span className="text-slate-200">
                            {stage.stageNumber}. {stage.title}
                          </span>
                          <span className="text-xs text-slate-400 tabular-nums">
                            {stage.milestones.length} {stage.milestones.length === 1 ? 'milestone' : 'milestones'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span>Your roadmap progress</span>
                      <span className="font-mono text-cyan-300 tabular-nums">
                        {doneCount}/{allMilestones.length} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigate('roadmaps')}
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700"
                      >
                        <span>Continue Roadmap</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('projects')}
                        className="text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors"
                      >
                        Related Projects →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Trusted by Campus Builders
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            How students turn structured coursework and real deliverables into internship offers.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1226] p-6"
            >
              <p className="text-base leading-relaxed text-slate-200">“{item.quote}”</p>
              <footer className="mt-6 flex items-center gap-4 border-t border-slate-800/80 pt-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <p className="font-display text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-cyan-300">{item.role}</p>
                  <p className="text-xs text-slate-400">{item.university}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
};
