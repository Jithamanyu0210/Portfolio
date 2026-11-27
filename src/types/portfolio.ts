export type NavIconName =
  | 'home'
  | 'user'
  | 'layers'
  | 'folder'
  | 'briefcase'
  | 'graduation'
  | 'trophy'
  | 'award'
  | 'code'
  | 'mail';

export interface NavItem {
  label: string;
  href: string;
  id: string;
  iconName: NavIconName;
}

export interface EducationMilestone {
  year: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface EducationInfo {
  institution: string;
  shortName: string;
  degree: string;
  expectedGraduation: string;
  cgpa: string;
  milestones: EducationMilestone[];
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  title: string;
  subtitle: string;
  heroIntro: string;
  aboutIntro: string;
  moreAboutDetails: {
    engineeringApproach: string;
    currentFocus: string;
    coursework: string[];
  };
  careerFocus: string[];
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  resumeUrl: string;
  education: EducationInfo;
}

export interface CodingProfileItem {
  id: string;
  platform: 'LeetCode' | 'HackerRank' | 'CodeChef' | 'Codeforces';
  handle: string;
  url: string;
  description: string;
  focusTag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  iconName: 'code' | 'globe' | 'server' | 'brain' | 'cpu' | 'wrench';
  skills: string[];
  appliedContext: string;
}

export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'AI / ML'
  | 'FinTech'
  | 'AgriTech'
  | 'CareerTech';

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  shortDescription: string;
  problemSolved: string;
  objective: string;
  architectureSummary: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  backendUrl?: string;
  imageUrl?: string;
  previewVariant:
    | 'creditlens'
    | 'truthlens'
    | 'placementiq'
    | 'farmflow'
    | 'fooddelivery';
  status: 'Live' | 'GitHub' | 'Backend / In Development';
  ownershipLabel: 'Individual Project' | 'Team / Collaborative Project';
  contributionNote: string;
  evaluationMetrics?: { label: string; value: string }[];
}

export interface FutureInternTask {
  id: string;
  taskNumber: string;
  code: string;
  title: string;
  businessContext: string;
  description: string;
  workCompleted: string[];
  githubUrl: string;
  previewImageUrl?: string;
}

export interface AwsLearningArea {
  id: string;
  title: string;
  subtitle: string;
  topics: string[];
  services?: string[];
  badgePdfUrl?: string;
  credlyUrl?: string;
}

export interface ExperienceItem {
  id: string;
  type: 'prompt-engineering' | 'aws-cloud';
  organization: string;
  role: string;
  duration: string;
  period: string;
  mode: string;
  credentialSummary?: string;
  description: string;
  highlights: string[];
  skillsApplied: string[];
  certificateUrl?: string;
  secondaryCertificateUrl?: string;
  lorUrl?: string;
  offerLetterUrl?: string;
  futureTasks?: FutureInternTask[];
  awsLearningAreas?: AwsLearningArea[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Sports' | 'Competition' | 'Leadership' | 'Community';
  year?: string;
  detail: string;
  extendedContext: string;
  proofUrl?: string;
  iconName: 'trophy' | 'award' | 'code' | 'users' | 'heart' | 'sparkles';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  note?: string;
  issuedDate?: string;
  credentialCode?: string;
  missingNote?: string;
  featured?: boolean;
  category: 'Cloud' | 'Internship' | 'Programming' | 'AI & ML' | 'Web' | 'Communication';
  skillsCovered: string[];
  certificateImageUrl?: string;
  downloadFileName?: string;
  verificationUrl?: string;
}
