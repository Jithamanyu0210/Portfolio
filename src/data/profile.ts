import type { NavItem, ProfileData } from '../types/portfolio';

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', iconName: 'home' },
  { id: 'about', label: 'About', href: '#about', iconName: 'user' },
  { id: 'skills', label: 'Skills', href: '#skills', iconName: 'layers' },
  { id: 'projects', label: 'Projects', href: '#projects', iconName: 'folder' },
  { id: 'experience', label: 'Experience', href: '#experience', iconName: 'briefcase' },
  { id: 'education', label: 'Education', href: '#education', iconName: 'graduation' },
  { id: 'achievements', label: 'Achievements', href: '#achievements', iconName: 'trophy' },
  { id: 'certifications', label: 'Certifications', href: '#certifications', iconName: 'award' },
  { id: 'coding-profiles', label: 'Coding Profiles', href: '#coding-profiles', iconName: 'code' },
  { id: 'contact', label: 'Contact', href: '#contact', iconName: 'mail' },
];

export const profileData: ProfileData = {
  fullName: 'Siripurapu Jithamanyu',
  shortName: 'Jithamanyu',
  title: 'Aspiring Software Engineer',
  subtitle:
    'Building intelligent applications and solving real-world problems through software development, AI and technology.',
  heroIntro:
    'I enjoy transforming complex ideas into practical, user-focused solutions through creativity, continuous learning and hands-on development.',
  aboutIntro:
    'I am a Computer Science undergraduate passionate about software development, problem-solving, full-stack engineering and machine learning. I enjoy building practical applications that solve real-world problems and continuously improving my technical skills.',
  moreAboutDetails: {
    engineeringApproach:
      'I approach engineering problems by starting with clear requirements, modeling data flow cleanly, and choosing practical technologies that balance reliability and speed.',
    currentFocus:
      'Strengthening algorithmic problem-solving in Java and Python while building full-stack web applications and ML-backed decision tools.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  careerFocus: [
    'Software Engineering Internships & Product-Based Roles',
    'Full-Stack Web Systems (React, Node.js, REST APIs)',
    'Data Structures, Algorithms & Competitive Programming',
    'Applied Machine Learning & AI-Assisted Applications',
  ],
  email: 'jithamanyu0210@gmail.com',
  githubUrl: 'https://github.com/Jithamanyu0210/',
  githubHandle: 'Jithamanyu0210',
  linkedinUrl: 'https://www.linkedin.com/in/SiripurapuJithamanyu',
  linkedinHandle: 'in/SiripurapuJithamanyu',
  resumeUrl: '/resume.pdf',
  education: {
    institution: 'Prasad V Potluri Siddhartha Institute of Technology',
    shortName: 'PVPSIT',
    degree: 'B.Tech – Computer Science and Engineering',
    expectedGraduation: '2028',
    cgpa: '9.31/10',
    milestones: [
      {
        year: '2024',
        title: 'B.Tech CSE Enrollment',
        subtitle: 'PVPSIT, Vijayawada',
        detail:
          'Started undergraduate studies in Computer Science & Engineering, building foundations in C, Java, Python, and DSA.',
      },
      {
        year: '2025–2026',
        title: 'Hackathons, Internships & 9.31/10 CGPA',
        subtitle: 'Applied Software & Cloud Engineering',
        detail:
          'Maintained a 9.31/10 CGPA while completing Future Interns (Prompt Engineering) and AWS Academy Cloud Virtual Internship (Grade O), plus winning the ISTE ML Hackathon.',
      },
      {
        year: '2028',
        title: 'Expected Graduation',
        subtitle: 'Bachelor of Technology (CSE)',
        detail:
          'Preparing for product-based Software Engineering internships and full-time engineering roles.',
      },
    ],
  },
};
