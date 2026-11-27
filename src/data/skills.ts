import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    shortLabel: 'Languages',
    description: 'Core languages for algorithmic problem-solving, OOP, backend APIs, and data queries.',
    iconName: 'code',
    skills: ['C', 'Java', 'Python', 'JavaScript', 'SQL'],
    appliedContext:
      'Java and Python anchor my competitive programming and ML work, while JavaScript and SQL power full-stack applications and relational queries.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    shortLabel: 'UI & Web',
    description: 'Responsive component architecture and modern web interfaces.',
    iconName: 'globe',
    skills: ['HTML', 'CSS', 'React'],
    appliedContext:
      'Used to craft interactive client experiences across CreditLens, Food Delivery Time Prediction, and this 3D portfolio.',
  },
  {
    id: 'backend-db',
    title: 'Backend and Database',
    shortLabel: 'APIs & Data',
    description: 'Server-side REST API engineering and document persistence.',
    iconName: 'server',
    skills: ['Node.js', 'Express.js', 'MongoDB'],
    appliedContext:
      'Used in CreditLens and FarmFlow to build Express REST endpoints, business validation, and MongoDB Atlas data models.',
  },
  {
    id: 'ml-data',
    title: 'Machine Learning and Data',
    shortLabel: 'ML & Analytics',
    description: 'Data preprocessing, exploratory analysis, and predictive modeling.',
    iconName: 'brain',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    appliedContext:
      'Applied in Food Delivery Time Prediction (Gradient Boosting Regressor) for cleaning 45.5K records, training, and evaluation.',
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    shortLabel: 'CS Core',
    description: 'Academic and algorithmic foundations behind reliable software.',
    iconName: 'cpu',
    skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Computer Networks'],
    appliedContext:
      'Core B.Tech CSE curriculum reinforced through ACM Summer School on Competitive Programming and regular DSA contests.',
  },
  {
    id: 'tools',
    title: 'Tools',
    shortLabel: 'Workflow',
    description: 'Version control, collaborative repositories, and development environment.',
    iconName: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
    appliedContext:
      'Daily engineering workflow across personal full-stack builds, collaborative GitHub projects, and internship task repositories.',
  },
];
