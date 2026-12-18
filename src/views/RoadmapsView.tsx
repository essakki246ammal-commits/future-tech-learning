import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Milestone } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { LEARNING_ROADMAPS } from '../data/platformData';

export const RoadmapsView: React.FC = () => {
  const { completedMilestones, toggleMilestone, navigate } = usePlatform();
  const [selectedRoadmapId, setSelectedRoadmapId] = useState(LEARNING_ROADMAPS[0].id);

  const activeRoadmap =
    LEARNING_ROADMAPS.find((r) => r.id === selectedRoadmapId) ?? LEARNING_ROADMAPS[0];

  const allMilestones = activeRoadmap.stages.flatMap((s) => s.milestones);
  const completedCount = allMilestones.filter((m) => completedMilestones.includes(m.id)).length;
  const completionPct = Math.round((completedCount / allMilestones.length) * 100);

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-sm font-medium text-cyan-300">Guided Career Pathways</p>
        <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Beginner-to-Advanced Learning Roadmaps
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Follow structured engineering and design milestones from core syntax to production capstones. Check off milestones to track your readiness.
        </p>
      </div>

      {/* Roadmap Selector Tabs */}
      <div className="mt-7 flex flex-wrap gap-2">
        {LEARNING_ROADMAPS.map((rm) => {
          const rmMilestones = rm.stages.flatMap((s) => s.milestones);
          const rmDone = rmMilestones.filter((m) => completedMilestones.includes(m.id)).length;
          const isSelected = rm.id === activeRoadmap.id;

          return (
            <button
              key={rm.id}
              type="button"
              onClick={() => setSelectedRoadmapId(rm.id)}
              className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/20 to-cyan-500/15 text-white'
                  : 'border-slate-800 bg-[#0B1226] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <p className="font-display text-sm font-semibold whitespace-nowrap">{rm.title}</p>
              <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                {rm.duration} · {rmDone}/{rmMilestones.length} done
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Roadmap Summary Banner */}
      <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0B1226] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-300">
              Target Role: {activeRoadmap.targetRole} · {activeRoadmap.difficulty} ·{' '}
              {activeRoadmap.duration}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {activeRoadmap.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {activeRoadmap.description}
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0 rounded-xl border border-slate-800 bg-[#080E1E] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Roadmap Completion</span>
              <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums">
                {completionPct}%
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-400 tabular-nums">
              {completedCount} of {allMilestones.length} milestones verified
            </p>
          </div>
        </div>
      </div>

      {/* Staged Timeline */}
      <div className="mt-10 space-y-8">
        {activeRoadmap.stages.map((stage) => (
          <section key={stage.stageNumber} className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-cyan-300">{stage.tier}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{stage.title}</h3>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">
                {stage.milestones.filter((m) => completedMilestones.includes(m.id)).length} /{' '}
                {stage.milestones.length} Milestones Completed
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {stage.milestones.map((milestone) => {
                const isDone = completedMilestones.includes(milestone.id);
                return (
                  <div
                    key={milestone.id}
                    className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                      isDone
                        ? 'border-cyan-500/40 bg-[#0E1C36]'
                        : 'border-slate-800/90 bg-[#080E1E]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Milestone className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                          <span className="tabular-nums">{milestone.estimatedWeeks} Weeks</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleMilestone(milestone.id)}
                          aria-pressed={isDone}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            isDone
                              ? 'border border-cyan-500/40 bg-cyan-500/20 text-cyan-200'
                              : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                          }`}
                        >
                          {isDone ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Completed</span>
                            </>
                          ) : (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Mark Milestone</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h4 className="mt-3 font-display text-lg font-semibold text-white">
                        {milestone.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {milestone.summary}
                      </p>

                      <div className="mt-4">
                        <p className="text-xs font-medium text-slate-400">Key Deliverables</p>
                        <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                          {milestone.deliverables.map((del) => (
                            <li key={del}>— {del}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {milestone.relatedSkillId && (
                      <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                        <button
                          type="button"
                          onClick={() => navigate('skill-detail', milestone.relatedSkillId)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                        >
                          <span>Study Linked Skill Track</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
