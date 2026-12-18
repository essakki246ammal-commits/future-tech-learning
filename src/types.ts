export type PageId =
  | 'home'
  | 'skills'
  | 'skill-detail'
  | 'roadmaps'
  | 'projects'
  | 'careers'
  | 'dashboard'
  | 'certificates'
  | 'about'
  | 'contact';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type SkillCluster =
  | 'All'
  | 'Software Engineering'
  | 'AI & Data'
  | 'Design & Growth'
  | 'Cloud & Security';

export interface SkillModule {
  id: string;
  title: string;
  hours: number;
  lessons: string[];
}

export interface SkillCourse {
  id: string;
  slug: string;
  title: string;
  cluster: Exclude<SkillCluster, 'All'>;
  tagline: string;
  description: string;
  duration: string;
  totalHours: number;
  difficulty: DifficultyLevel;
  enrolledCount: number;
  projectCount: number;
  rating: string;
  tools: string[];
  outcomes: string[];
  modules: SkillModule[];
  visualAsset?: string;
  accentTone: 'cyan' | 'violet' | 'indigo';
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  summary: string;
  relatedSkillId?: string;
  estimatedWeeks: number;
  deliverables: string[];
}

export interface RoadmapStage {
  stageNumber: number;
  tier: string;
  title: string;
  milestones: RoadmapMilestone[];
}

export interface LearningRoadmap {
  id: string;
  title: string;
  targetRole: string;
  duration: string;
  difficulty: string;
  description: string;
  stages: RoadmapStage[];
}

export interface StudentProject {
  id: string;
  title: string;
  domain: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  summary: string;
  problemStatement: string;
  technologies: string[];
  deliverables: string[];
  rubricFocus: string[];
  relatedSkillId: string;
}

export interface CareerListing {
  id: string;
  title: string;
  company: string;
  roleType: 'Internship' | 'Full-Time' | 'Fellowship';
  workMode: 'Remote' | 'Hybrid' | 'On-Site';
  location: string;
  stipendOrSalary: string;
  deadline: string;
  eligibility: string;
  requiredSkills: string[];
  description: string;
  careerGuidance: string;
  isDemo: true;
}

export interface LearningGoal {
  id: string;
  title: string;
  targetDate: string;
  completed: boolean;
}

export interface StudentProfile {
  fullName: string;
  email: string;
  university: string;
  major: string;
  graduationYear: string;
  targetRole: string;
  bio: string;
  githubHandle: string;
}

export interface DemoCertificate {
  id: string;
  credentialCode: string;
  courseId: string;
  title: string;
  issuer: string;
  issuedDate: string;
  hoursCompleted: number;
  grade: string;
  skillsValidated: string[];
  isDemo: true;
}
