import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, FolderGit2, Search, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { STUDENT_PROJECTS } from '../data/platformData';
import { DifficultyLevel, StudentProject } from '../types';

const DIFFICULTIES: ('All' | DifficultyLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const ProjectsView: React.FC = () => {
  const { completedProjectIds, toggleProjectComplete, navigate } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDENT_PROJECTS.filter((project) => {
      const matchesDifficulty =
        difficultyFilter === 'All' || project.difficulty === difficultyFilter;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.domain.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesDifficulty && matchesSearch;
    });
  }, [searchQuery, difficultyFilter]);

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">Hands-On Portfolio Studio</p>
          <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Real-World Student Projects
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Build verifiable engineering, AI, security, and product design projects structured around clear problem statements and industry review rubrics.
          </p>
        </div>

        <div className="w-full lg:w-88">
          <label htmlFor="projects-search" className="sr-only">
            Search projects
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              id="projects-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project, domain, or stack..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#0B1226] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
            />
          </div>
        </div>
      </div>

      {/* Filters & Completion Count */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects by difficulty"
          className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1226] p-1"
        >
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficultyFilter(level)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                difficultyFilter === level
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400 tabular-nums">
          {completedProjectIds.length} of {STUDENT_PROJECTS.length} projects completed in your portfolio
        </p>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-800 bg-[#0B1226] p-10 text-center">
          <p className="font-display text-lg font-semibold text-white">No projects match your filter</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setDifficultyFilter('All');
            }}
            className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const isCompleted = completedProjectIds.includes(project.id);
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isCompleted
                    ? 'border-cyan-500/40 bg-[#0D1932]'
                    : 'border-slate-800 bg-[#0B1226] hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {project.domain} · {project.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      {project.estimatedHours}h
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold text-white">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <p className="mt-4 text-xs text-slate-400">
                    Stack: {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>View Project Brief</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleProjectComplete(project.id)}
                    aria-pressed={isCompleted}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isCompleted
                        ? 'border border-cyan-500/40 bg-cyan-500/20 text-cyan-200'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0B1226] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-cyan-300">
                  {selectedProject.domain} · {selectedProject.difficulty} ·{' '}
                  {selectedProject.estimatedHours} Hours Estimated
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <h3 className="font-display font-semibold text-white">Problem Statement</h3>
                <p className="mt-1.5 leading-relaxed text-slate-300">
                  {selectedProject.problemStatement}
                </p>
              </div>

              <div>
                <h3 className="font-display font-semibold text-white">Required Deliverables</h3>
                <ul className="mt-2 space-y-1.5 text-slate-300">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display font-semibold text-white">Evaluation Rubric Focus</h3>
                <p className="mt-1.5 text-slate-300">
                  {selectedProject.rubricFocus.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="font-display font-semibold text-white">Technologies</h3>
                <p className="mt-1.5 text-slate-300">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => {
                  const sid = selectedProject.relatedSkillId;
                  setSelectedProject(null);
                  navigate('skill-detail', sid);
                }}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Review Linked Skill Track →
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleProjectComplete(selectedProject.id)}
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  {completedProjectIds.includes(selectedProject.id)
                    ? 'Marked Completed'
                    : 'Mark Project Completed'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
