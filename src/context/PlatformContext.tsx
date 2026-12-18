import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_PROFILE,
  INITIAL_COMPLETED_MILESTONES,
  INITIAL_COMPLETED_MODULES,
  INITIAL_COMPLETED_PROJECTS,
  INITIAL_DEMO_CERTIFICATES,
  INITIAL_ENROLLED_COURSES,
  INITIAL_GOALS,
  SKILLS_CATALOG,
} from '../data/platformData';
import { DemoCertificate, LearningGoal, PageId, StudentProfile } from '../types';

interface PersistedState {
  profile: StudentProfile;
  enrolledCourseIds: string[];
  completedModules: Record<string, string[]>;
  completedMilestones: string[];
  completedProjectIds: string[];
  appliedJobIds: string[];
  savedJobIds: string[];
  goals: LearningGoal[];
  weeklyActivityBonus: number[];
}

const STORAGE_KEY = 'skillsphere_student_state_v1';

const DEFAULT_PERSISTED_STATE: PersistedState = {
  profile: DEFAULT_PROFILE,
  enrolledCourseIds: INITIAL_ENROLLED_COURSES,
  completedModules: INITIAL_COMPLETED_MODULES,
  completedMilestones: INITIAL_COMPLETED_MILESTONES,
  completedProjectIds: INITIAL_COMPLETED_PROJECTS,
  appliedJobIds: [],
  savedJobIds: ['job-frontend-intern'],
  goals: INITIAL_GOALS,
  weeklyActivityBonus: [1.5, 2.0, 1.0, 2.5, 2.0, 3.0, 1.5],
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
      enrolledCourseIds: Array.isArray(parsed.enrolledCourseIds)
        ? parsed.enrolledCourseIds
        : INITIAL_ENROLLED_COURSES,
      completedModules: parsed.completedModules ?? INITIAL_COMPLETED_MODULES,
      completedMilestones: Array.isArray(parsed.completedMilestones)
        ? parsed.completedMilestones
        : INITIAL_COMPLETED_MILESTONES,
      completedProjectIds: Array.isArray(parsed.completedProjectIds)
        ? parsed.completedProjectIds
        : INITIAL_COMPLETED_PROJECTS,
      appliedJobIds: Array.isArray(parsed.appliedJobIds) ? parsed.appliedJobIds : [],
      savedJobIds: Array.isArray(parsed.savedJobIds) ? parsed.savedJobIds : [],
      goals: Array.isArray(parsed.goals) ? parsed.goals : INITIAL_GOALS,
      weeklyActivityBonus:
        Array.isArray(parsed.weeklyActivityBonus) && parsed.weeklyActivityBonus.length === 7
          ? parsed.weeklyActivityBonus
          : DEFAULT_PERSISTED_STATE.weeklyActivityBonus,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

interface PlatformContextValue {
  activePage: PageId;
  selectedSkillId: string;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  navigate: (page: PageId, skillId?: string) => void;
  profile: StudentProfile;
  updateProfile: (next: StudentProfile) => void;
  enrolledCourseIds: string[];
  enrollInCourse: (courseId: string) => void;
  unenrollCourse: (courseId: string) => void;
  completedModules: Record<string, string[]>;
  toggleModuleComplete: (courseId: string, moduleId: string) => void;
  getCourseProgress: (courseId: string) => number;
  completedMilestones: string[];
  toggleMilestone: (milestoneId: string) => void;
  completedProjectIds: string[];
  toggleProjectComplete: (projectId: string) => void;
  appliedJobIds: string[];
  applyToDemoJob: (jobId: string) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  goals: LearningGoal[];
  addGoal: (title: string, targetDate: string) => void;
  toggleGoal: (goalId: string) => void;
  deleteGoal: (goalId: string) => void;
  weeklyHours: { day: string; hours: number }[];
  certificates: DemoCertificate[];
  toastMessage: string | null;
  dismissToast: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('web-development');
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);
  const dismissToast = () => setToastMessage(null);

  const navigate = (page: PageId, skillId?: string) => {
    if (skillId) {
      setSelectedSkillId(skillId);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bumpTodayActivity = (hoursDelta: number) => {
    const dayIndex = (new Date().getDay() + 6) % 7; // Mon=0 .. Sun=6
    setState((prev) => {
      const nextWeekly = [...prev.weeklyActivityBonus];
      nextWeekly[dayIndex] = Math.min(8, Math.max(0.5, Number((nextWeekly[dayIndex] + hoursDelta).toFixed(1))));
      return { ...prev, weeklyActivityBonus: nextWeekly };
    });
  };

  const updateProfile = (next: StudentProfile) => {
    setState((prev) => ({ ...prev, profile: next }));
    showToast('Student profile updated');
  };

  const enrollInCourse = (courseId: string) => {
    const course = SKILLS_CATALOG.find((c) => c.id === courseId);
    setState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      };
    });
    bumpTodayActivity(0.5);
    if (course) {
      showToast(`Enrolled in ${course.title}`);
    }
  };

  const unenrollCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      enrolledCourseIds: prev.enrolledCourseIds.filter((id) => id !== courseId),
    }));
    showToast('Course removed from dashboard');
  };

  const toggleModuleComplete = (courseId: string, moduleId: string) => {
    let added = false;
    setState((prev) => {
      const current = prev.completedModules[courseId] ?? [];
      const exists = current.includes(moduleId);
      added = !exists;
      const updated = exists ? current.filter((id) => id !== moduleId) : [...current, moduleId];
      const nextEnrolled = prev.enrolledCourseIds.includes(courseId)
        ? prev.enrolledCourseIds
        : [...prev.enrolledCourseIds, courseId];
      return {
        ...prev,
        enrolledCourseIds: nextEnrolled,
        completedModules: {
          ...prev.completedModules,
          [courseId]: updated,
        },
      };
    });
    if (added) {
      bumpTodayActivity(1.0);
      showToast('Module completed · Dashboard progress updated');
    }
  };

  const getCourseProgress = (courseId: string) => {
    const course = SKILLS_CATALOG.find((c) => c.id === courseId);
    if (!course || course.modules.length === 0) return 0;
    const done = state.completedModules[courseId]?.length ?? 0;
    return Math.round((done / course.modules.length) * 100);
  };

  const toggleMilestone = (milestoneId: string) => {
    let added = false;
    setState((prev) => {
      const exists = prev.completedMilestones.includes(milestoneId);
      added = !exists;
      return {
        ...prev,
        completedMilestones: exists
          ? prev.completedMilestones.filter((id) => id !== milestoneId)
          : [...prev.completedMilestones, milestoneId],
      };
    });
    if (added) {
      bumpTodayActivity(0.5);
      showToast('Roadmap milestone marked complete');
    }
  };

  const toggleProjectComplete = (projectId: string) => {
    let added = false;
    setState((prev) => {
      const exists = prev.completedProjectIds.includes(projectId);
      added = !exists;
      return {
        ...prev,
        completedProjectIds: exists
          ? prev.completedProjectIds.filter((id) => id !== projectId)
          : [...prev.completedProjectIds, projectId],
      };
    });
    if (added) {
      bumpTodayActivity(1.5);
      showToast('Project marked completed in portfolio');
    } else {
      showToast('Project moved back to in-progress');
    }
  };

  const applyToDemoJob = (jobId: string) => {
    setState((prev) => {
      if (prev.appliedJobIds.includes(jobId)) return prev;
      return { ...prev, appliedJobIds: [...prev.appliedJobIds, jobId] };
    });
    showToast('Demo application submitted');
  };

  const toggleSaveJob = (jobId: string) => {
    setState((prev) => {
      const exists = prev.savedJobIds.includes(jobId);
      return {
        ...prev,
        savedJobIds: exists
          ? prev.savedJobIds.filter((id) => id !== jobId)
          : [...prev.savedJobIds, jobId],
      };
    });
  };

  const addGoal = (title: string, targetDate: string) => {
    const newGoal: LearningGoal = {
      id: `goal-${Date.now()}`,
      title: title.trim(),
      targetDate: targetDate.trim() || 'Upcoming',
      completed: false,
    };
    setState((prev) => ({ ...prev, goals: [newGoal, ...prev.goals] }));
    showToast('Learning goal added');
  };

  const toggleGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === goalId ? { ...g, completed: !g.completed } : g)),
    }));
  };

  const deleteGoal = (goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  };

  const weeklyHours = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, i) => ({
      day,
      hours: state.weeklyActivityBonus[i] ?? 1.0,
    }));
  }, [state.weeklyActivityBonus]);

  const certificates = useMemo(() => {
    const base = [...INITIAL_DEMO_CERTIFICATES];
    // Dynamically award a demo certificate whenever an enrolled course reaches 100%
    SKILLS_CATALOG.forEach((course) => {
      const done = state.completedModules[course.id]?.length ?? 0;
      if (done === course.modules.length && !base.some((c) => c.courseId === course.id)) {
        base.unshift({
          id: `cert-${course.id}`,
          credentialCode: `SS-2026-${course.id.slice(0, 3).toUpperCase()}-9021`,
          courseId: course.id,
          title: `${course.title} Mastery Track`,
          issuer: 'SkillSphere Academic & Industry Board',
          issuedDate: 'December 17, 2026',
          hoursCompleted: course.totalHours,
          grade: 'Distinction (100%)',
          skillsValidated: course.tools.slice(0, 4),
          isDemo: true,
        });
      }
    });
    return base;
  }, [state.completedModules]);

  return (
    <PlatformContext.Provider
      value={{
        activePage,
        selectedSkillId,
        globalSearchQuery,
        setGlobalSearchQuery,
        navigate,
        profile: state.profile,
        updateProfile,
        enrolledCourseIds: state.enrolledCourseIds,
        enrollInCourse,
        unenrollCourse,
        completedModules: state.completedModules,
        toggleModuleComplete,
        getCourseProgress,
        completedMilestones: state.completedMilestones,
        toggleMilestone,
        completedProjectIds: state.completedProjectIds,
        toggleProjectComplete,
        appliedJobIds: state.appliedJobIds,
        applyToDemoJob,
        savedJobIds: state.savedJobIds,
        toggleSaveJob,
        goals: state.goals,
        addGoal,
        toggleGoal,
        deleteGoal,
        weeklyHours,
        certificates,
        toastMessage,
        dismissToast,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
