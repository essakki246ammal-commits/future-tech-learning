import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Edit3,
  FolderGit2,
  Plus,
  Trash2,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { SKILLS_CATALOG, STUDENT_PROJECTS } from '../data/platformData';
import { StudentProfile } from '../types';

export const DashboardView: React.FC = () => {
  const {
    profile,
    updateProfile,
    enrolledCourseIds,
    unenrollCourse,
    completedModules,
    toggleModuleComplete,
    getCourseProgress,
    completedProjectIds,
    toggleProjectComplete,
    weeklyHours,
    goals,
    addGoal,
    toggleGoal,
    deleteGoal,
    certificates,
    navigate,
  } = usePlatform();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [draftProfile, setDraftProfile] = useState<StudentProfile>(profile);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDate, setNewGoalDate] = useState('');
  const [goalError, setGoalError] = useState<string | null>(null);

  const enrolledCourses = useMemo(
    () => SKILLS_CATALOG.filter((c) => enrolledCourseIds.includes(c.id)),
    [enrolledCourseIds]
  );

  const completedProjects = useMemo(
    () => STUDENT_PROJECTS.filter((p) => completedProjectIds.includes(p.id)),
    [completedProjectIds]
  );

  const averageProgress = useMemo(() => {
    if (enrolledCourses.length === 0) return 0;
    const sum = enrolledCourses.reduce((acc, c) => acc + getCourseProgress(c.id), 0);
    return Math.round(sum / enrolledCourses.length);
  }, [enrolledCourses, getCourseProgress]);

  const totalWeeklyHours = useMemo(
    () => weeklyHours.reduce((acc, d) => acc + d.hours, 0).toFixed(1),
    [weeklyHours]
  );

  const maxWeeklyBar = useMemo(
    () => Math.max(4, ...weeklyHours.map((d) => d.hours)),
    [weeklyHours]
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftProfile.fullName.trim() || !draftProfile.email.trim()) {
      setProfileError('Full name and academic email are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draftProfile.email.trim())) {
      setProfileError('Please enter a valid email address.');
      return;
    }
    setProfileError(null);
    updateProfile({
      ...draftProfile,
      fullName: draftProfile.fullName.trim(),
      email: draftProfile.email.trim(),
    });
    setIsEditingProfile(false);
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalTitle.trim().length < 3) {
      setGoalError('Enter a goal title with at least 3 characters.');
      return;
    }
    setGoalError(null);
    addGoal(newGoalTitle, newGoalDate || 'Jan 2027');
    setNewGoalTitle('');
    setNewGoalDate('');
  };

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-cyan-300">Student Learning Hub</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white">
            Welcome back, {profile.fullName}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {profile.major} · {profile.university} · Class of {profile.graduationYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setDraftProfile(profile);
              setProfileError(null);
              setIsEditingProfile((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1226] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors"
          >
            <Edit3 className="h-3.5 w-3.5 text-cyan-400" />
            <span>{isEditingProfile ? 'Close Editor' : 'Edit Profile'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('skills')}
            className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Enroll in New Skill
          </button>
        </div>
      </div>

      {/* Editable Profile Form */}
      {isEditingProfile && (
        <form
          onSubmit={handleSaveProfile}
          className="mt-6 rounded-2xl border border-cyan-500/40 bg-[#0B152E] p-6"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="font-display text-lg font-bold text-white">Edit Student Profile</h2>
            <p className="text-xs text-slate-400">Updates reflect across your dashboard & certificates</p>
          </div>

          {profileError && (
            <p role="alert" className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-200">
              {profileError}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={draftProfile.fullName}
                onChange={(e) => setDraftProfile({ ...draftProfile, fullName: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-slate-300">
                Academic Email
              </label>
              <input
                id="prof-email"
                type="email"
                value={draftProfile.email}
                onChange={(e) => setDraftProfile({ ...draftProfile, email: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-uni" className="block text-xs font-medium text-slate-300">
                College / University
              </label>
              <input
                id="prof-uni"
                type="text"
                value={draftProfile.university}
                onChange={(e) => setDraftProfile({ ...draftProfile, university: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-major" className="block text-xs font-medium text-slate-300">
                Degree & Major
              </label>
              <input
                id="prof-major"
                type="text"
                value={draftProfile.major}
                onChange={(e) => setDraftProfile({ ...draftProfile, major: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-grad" className="block text-xs font-medium text-slate-300">
                Graduation Year
              </label>
              <input
                id="prof-grad"
                type="text"
                value={draftProfile.graduationYear}
                onChange={(e) =>
                  setDraftProfile({ ...draftProfile, graduationYear: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-role" className="block text-xs font-medium text-slate-300">
                Target Career Role
              </label>
              <input
                id="prof-role"
                type="text"
                value={draftProfile.targetRole}
                onChange={(e) => setDraftProfile({ ...draftProfile, targetRole: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="prof-bio" className="block text-xs font-medium text-slate-300">
              Short Bio
            </label>
            <textarea
              id="prof-bio"
              rows={2}
              value={draftProfile.bio}
              onChange={(e) => setDraftProfile({ ...draftProfile, bio: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditingProfile(false)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      )}

      {/* 4 KPI Summary Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-5">
          <p className="text-xs text-slate-400">Enrolled Skill Tracks</p>
          <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {enrolledCourses.length}
          </p>
          <p className="mt-1 text-xs text-cyan-300">Active curriculum tracks</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-5">
          <p className="text-xs text-slate-400">Overall Course Progress</p>
          <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {averageProgress}%
          </p>
          <p className="mt-1 text-xs text-slate-400">Across enrolled modules</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-5">
          <p className="text-xs text-slate-400">Completed Projects</p>
          <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {completedProjects.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">Verified in portfolio</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-5">
          <p className="text-xs text-slate-400">Weekly Study Activity</p>
          <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {totalWeeklyHours}h
          </p>
          <p className="mt-1 text-xs text-cyan-300">{certificates.length} Demo Certificates</p>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Enrolled Courses & Completed Projects */}
        <div className="space-y-8 lg:col-span-7">
          {/* Enrolled Courses */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                <h2 className="font-display text-lg font-bold text-white">
                  Enrolled Courses & Module Tracker
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('skills')}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Add Courses →
              </button>
            </div>

            {enrolledCourses.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-300">You have not enrolled in any tracks yet.</p>
                <button
                  type="button"
                  onClick={() => navigate('skills')}
                  className="mt-4 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  Explore Skills Catalog
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                {enrolledCourses.map((course) => {
                  const doneList = completedModules[course.id] ?? [];
                  const pct = getCourseProgress(course.id);
                  const nextModule = course.modules.find((m) => !doneList.includes(m.id));

                  return (
                    <div
                      key={course.id}
                      className="rounded-xl border border-slate-800/90 bg-[#080E1E] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-slate-400">
                            {course.cluster} · {course.duration}
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('skill-detail', course.id)}
                            className="mt-0.5 text-left font-display text-base font-bold text-white hover:text-cyan-300 transition-colors"
                          >
                            {course.title}
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums">
                          {pct}%
                        </span>
                      </div>

                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                        {nextModule ? (
                          <button
                            type="button"
                            onClick={() => toggleModuleComplete(course.id, nextModule.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 font-medium text-cyan-200 hover:bg-slate-700 transition-colors"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Complete Next: {nextModule.title}</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>All {course.modules.length} modules completed</span>
                          </span>
                        )}

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => navigate('skill-detail', course.id)}
                            className="font-medium text-slate-300 hover:text-white"
                          >
                            Open Syllabus
                          </button>
                          <button
                            type="button"
                            onClick={() => unenrollCourse(course.id)}
                            className="text-slate-500 hover:text-rose-300 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Completed Projects */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-violet-400" />
                <h2 className="font-display text-lg font-bold text-white">Completed Projects</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Browse Projects →
              </button>
            </div>

            {completedProjects.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-slate-300">No projects marked complete yet.</p>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                >
                  Start Your First Project
                </button>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-slate-800/80">
                {completedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-xs text-slate-400">
                        {proj.domain} · {proj.difficulty} · {proj.estimatedHours}h
                      </p>
                      <p className="mt-0.5 font-display text-sm font-semibold text-white">
                        {proj.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleProjectComplete(proj.id)}
                      className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:border-rose-400/40 hover:text-rose-200 transition-colors"
                    >
                      Mark Incomplete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Weekly Activity Chart, Skill Progress, Goals & Profile Summary */}
        <div className="space-y-8 lg:col-span-5">
          {/* Weekly Activity Chart */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Weekly Activity Chart</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Study hours logged this week (updates as you complete modules & projects)
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums">
                {totalWeeklyHours} hrs
              </span>
            </div>

            <div className="mt-6 flex h-44 items-end justify-between gap-2.5 border-b border-slate-800 pb-3">
              {weeklyHours.map((entry) => {
                const heightPct = Math.max(10, Math.round((entry.hours / maxWeeklyBar) * 100));
                return (
                  <div key={entry.day} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                    <span className="font-mono text-[11px] text-slate-300 tabular-nums">
                      {entry.hours}h
                    </span>
                    <div className="w-full max-w-[36px] flex-1 flex items-end rounded-t-md bg-slate-900/80 overflow-hidden">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-violet-600 to-cyan-400 transition-all duration-300"
                        style={{ height: `${heightPct}%` }}
                        title={`${entry.day}: ${entry.hours} hours`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-2.5 flex justify-between gap-2.5 text-center text-xs font-medium text-slate-400">
              {weeklyHours.map((entry) => (
                <span key={entry.day} className="flex-1">
                  {entry.day}
                </span>
              ))}
            </div>
          </section>

          {/* Skill Progress Tracker */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <h2 className="font-display text-lg font-bold text-white">Skill Progress Tracker</h2>
            <p className="mt-1 text-xs text-slate-400">
              Mastery breakdown across your active learning tracks
            </p>

            <div className="mt-5 space-y-4">
              {enrolledCourses.map((course) => {
                const pct = getCourseProgress(course.id);
                return (
                  <div key={course.id}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium text-slate-200">{course.title}</span>
                      <span className="font-mono text-cyan-300 tabular-nums">{pct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              {enrolledCourses.length === 0 && (
                <p className="text-xs text-slate-400">Enroll in a skill track to track mastery.</p>
              )}
            </div>
          </section>

          {/* Learning Goals */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <h2 className="font-display text-lg font-bold text-white">Learning Goals</h2>

            <form onSubmit={handleAddGoal} className="mt-4 space-y-2.5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  placeholder="Add a learning milestone..."
                  aria-label="New learning goal title"
                  className="flex-1 rounded-lg border border-slate-700 bg-[#080E1E] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={newGoalDate}
                  onChange={(e) => setNewGoalDate(e.target.value)}
                  placeholder="Target (e.g. Jan 15)"
                  aria-label="Target completion date"
                  className="sm:w-32 rounded-lg border border-slate-700 bg-[#080E1E] px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </div>
              {goalError && <p className="text-xs text-rose-300">{goalError}</p>}
            </form>

            <ul className="mt-5 space-y-2.5">
              {goals.map((goal) => (
                <li
                  key={goal.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-800/80 bg-[#080E1E] p-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleGoal(goal.id)}
                    className="flex items-start gap-2.5 text-left"
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        goal.completed
                          ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                          : 'border-slate-600'
                      }`}
                    >
                      {goal.completed && <Check className="h-3 w-3" />}
                    </span>
                    <div>
                      <p
                        className={`text-xs font-medium ${
                          goal.completed ? 'line-through text-slate-500' : 'text-slate-200'
                        }`}
                      >
                        {goal.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">Target: {goal.targetDate}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteGoal(goal.id)}
                    aria-label={`Delete goal ${goal.title}`}
                    className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Student Profile Summary Card */}
          <section className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Student Profile</h2>
              <button
                type="button"
                onClick={() => navigate('certificates')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Certificates</span>
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">{profile.bio}</p>
            <dl className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Target Role</dt>
                <dd className="text-right font-medium text-slate-200">{profile.targetRole}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Academic Email</dt>
                <dd className="text-right text-slate-300">{profile.email}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
};
