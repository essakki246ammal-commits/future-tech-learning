import React from 'react';
import { ArrowLeft, BookOpen, Check, CheckCircle2, Clock, Layers } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SKILLS_CATALOG, STUDENT_PROJECTS } from '../data/platformData';
import { SkillIllustration } from '../components/SkillIllustration';

export const SkillDetailView: React.FC = () => {
  const {
    selectedSkillId,
    navigate,
    enrolledCourseIds,
    enrollInCourse,
    completedModules,
    toggleModuleComplete,
    getCourseProgress,
  } = usePlatform();

  const skill = SKILLS_CATALOG.find((s) => s.id === selectedSkillId) ?? SKILLS_CATALOG[0];
  const isEnrolled = enrolledCourseIds.includes(skill.id);
  const doneModules = completedModules[skill.id] ?? [];
  const progress = getCourseProgress(skill.id);
  const relatedProjects = STUDENT_PROJECTS.filter((p) => p.relatedSkillId === skill.id);

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('skills')}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Explore Skills</span>
      </button>

      {/* Top Split Overview */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1226] p-6 sm:p-8 lg:col-span-8">
          <div>
            <p className="text-xs font-medium text-cyan-300">
              {skill.cluster} · {skill.difficulty} Level · {skill.rating} Student Rating
            </p>
            <h1 className="headline-balance mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {skill.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-200">{skill.description}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-800/80 py-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">Learning Duration</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <Clock className="h-4 w-4 text-cyan-400" />
                  <span>{skill.duration}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Total Study Hours</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                  {skill.totalHours} Hours
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Difficulty</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <Layers className="h-4 w-4 text-violet-400" />
                  <span>{skill.difficulty}</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Modules & Labs</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white tabular-nums">
                  <BookOpen className="h-4 w-4 text-cyan-400" />
                  <span>{skill.modules.length} Modules</span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="font-display text-base font-semibold text-white">
                Key Career Outcomes
              </h2>
              <ul className="mt-3 space-y-2.5">
                {skill.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              Core Technologies: {skill.tools.join(' · ')}
            </p>
          </div>
        </div>

        {/* Enrollment & Progress Panel */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1226] lg:col-span-4">
          <SkillIllustration skill={skill} className="h-44 w-full shrink-0" />
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <p className="text-xs text-slate-400 tabular-nums">
                {skill.enrolledCount.toLocaleString()} college students enrolled
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-white">
                {isEnrolled ? 'Your Active Track' : 'Start This Skill Track'}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                {isEnrolled
                  ? 'Check off modules below as you study to update your Student Dashboard and earn your demo completion certificate.'
                  : 'Enroll now to add this curriculum to your Student Dashboard and unlock progress tracking.'}
              </p>

              {isEnrolled && (
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                    <span>Track completion</span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {doneModules.length}/{skill.modules.length} modules ({progress}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              {!isEnrolled ? (
                <button
                  type="button"
                  onClick={() => enrollInCourse(skill.id)}
                  className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Enroll in {skill.title}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Open in Student Dashboard
                </button>
              )}

              {progress === 100 && (
                <button
                  type="button"
                  onClick={() => navigate('certificates')}
                  className="w-full rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
                >
                  View Earned Demo Certificate
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Curriculum Topics */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Curriculum Topics & Interactive Syllabus
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Mark completed modules to automatically synchronize your weekly activity and skill progress.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skill.modules.map((mod, idx) => {
            const isDone = doneModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isDone
                    ? 'border-cyan-500/40 bg-[#0D1A33]'
                    : 'border-slate-800 bg-[#0B1226]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-400 tabular-nums">
                      Module 0{idx + 1} · {mod.hours} Hours
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {mod.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleModuleComplete(skill.id, mod.id)}
                    aria-pressed={isDone}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isDone
                        ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{isDone ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-3.5 text-sm text-slate-300">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson} className="flex items-center gap-2">
                      <span className="text-cyan-400" aria-hidden="true">
                        —
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Real-World Projects */}
      {relatedProjects.length > 0 && (
        <section className="mt-12 border-t border-slate-800/80 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Apply This Skill in Real Projects
            </h2>
            <button
              type="button"
              onClick={() => navigate('projects')}
              className="text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              Browse All Projects →
            </button>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-slate-800 bg-[#0B1226] p-5"
              >
                <p className="text-xs text-slate-400">
                  {proj.difficulty} · {proj.estimatedHours} Hours Estimated
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {proj.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{proj.summary}</p>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="mt-4 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Inspect Project Deliverables →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
