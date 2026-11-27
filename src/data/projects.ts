import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'creditlens',
    name: 'CreditLens',
    tagline: 'Loan Affordability & Repayment Planner',
    categories: ['Full Stack', 'FinTech', 'AI / ML'],
    shortDescription:
      'A financial planning application that helps users evaluate loan affordability within real monthly cashflow, calculate reducing-balance EMIs, explore repayment schedules, and receive AI-powered financial insights.',
    problemSolved:
      'Conventional loan calculators compute an isolated monthly EMI without accounting for living costs, existing loan obligations, or cumulative lifetime interest—leaving borrowers exposed to overleveraging.',
    objective:
      'Provide retail borrowers with transparent, cashflow-aware affordability metrics, prepayment simulations, and contextual AI guidance before committing to debt.',
    architectureSummary:
      'React frontend paired with a Node.js and Express.js REST backend, MongoDB Atlas persistence, and Google Gemini AI integration for financial scenario analysis.',
    keyFeatures: [
      'Loan affordability calculations based on net cashflow and Debt-to-Income (DTI)',
      'Reducing-balance EMI breakdown and interactive repayment schedule planning',
      'Monthly budget insights and financial scenario analysis',
      'Prepayment strategy simulation to evaluate tenure and interest savings',
      'Google Gemini AI financial assistant for risk-aware guidance',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI'],
    githubUrl: 'https://github.com/Jithamanyu0210/CreditLens',
    liveDemoUrl: 'https://credit-lens-orcin.vercel.app/',
    previewVariant: 'creditlens',
    status: 'Live',
    ownershipLabel: 'Individual Project',
    contributionNote:
      'Designed and built end-to-end across React frontend, Express API, MongoDB schema, and Gemini AI integration.',
  },
  {
    id: 'food-delivery-time',
    name: 'Food Delivery Time Prediction',
    tagline: 'Full-Stack Machine Learning Web Application',
    categories: ['AI / ML', 'Full Stack'],
    shortDescription:
      'A machine-learning web application predicting food delivery duration in minutes from operational, weather, traffic density, courier rating, and geodesic distance parameters.',
    problemSolved:
      'Food delivery ETAs fluctuate sharply across traffic congestion, adverse weather, distance, and courier experience, requiring reliable predictive modeling rather than static distance estimates.',
    objective:
      'Train and serve a production regression pipeline via Flask REST APIs to a responsive React interface with transparent model metrics and feature-impact breakdowns.',
    architectureSummary:
      'Python ML training pipeline (Scikit-learn Gradient Boosting Regressor serialized via Joblib) served over Flask 3.1 REST endpoints to a React 18 + Vite + Tailwind CSS client.',
    keyFeatures: [
      'Data preprocessing and feature pipeline on 45,584 Kaggle Zomato delivery records',
      'Gradient Boosting Regressor model inference for real-time ETA prediction',
      'Displays holdout evaluation metrics (MAE, RMSE, R² Score) and feature impact breakdown',
      'Prediction history logging with CSV export and Exploratory Data Analysis (EDA) views',
    ],
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Joblib',
      'Flask',
      'React',
      'Vite',
    ],
    githubUrl: 'https://github.com/Jithamanyu0210/FoodDeliveryTime',
    liveDemoUrl: 'https://food-delivery-time-seven.vercel.app/',
    backendUrl: 'https://fooddeliverytime-3.onrender.com/',
    previewVariant: 'fooddelivery',
    status: 'Live',
    ownershipLabel: 'Individual Project',
    contributionNote:
      'Built the full ML preprocessing/training pipeline, Flask inference API, and React prediction & EDA interface.',
    evaluationMetrics: [
      { label: 'Model', value: 'Gradient Boosting Regressor' },
      { label: 'R² Score', value: '80.55%' },
      { label: 'RMSE', value: '4.14 min' },
      { label: 'MAE', value: '3.30 min' },
    ],
  },
  {
    id: 'placementiq',
    name: 'PlacementIQ',
    tagline: 'Placement Gap Detector & Career Readiness',
    categories: ['Full Stack', 'CareerTech', 'AI / ML'],
    shortDescription:
      'A collaborative placement-readiness platform designed to analyze resumes, pinpoint skill gaps, match job descriptions, and surface actionable readiness insights.',
    problemSolved:
      'Students preparing for software placements often lack structured feedback showing how their resumes, technical skills, and coding profiles align with target job requirements.',
    objective:
      'Combine resume parsing, job matching, coding/GitHub profile insights, and AI-assisted gap analysis inside a unified career-readiness workspace.',
    architectureSummary:
      'Turborepo monorepo with a Next.js 14 + TypeScript + Tailwind CSS web app and an Express.js + Prisma + PostgreSQL + Redis/BullMQ API integrating Firebase and Google Gemini / LangChain.',
    keyFeatures: [
      'Resume analysis and issue identification with structured improvement feedback',
      'Skill-gap detection and job-description matching workflows',
      'Coding profile and GitHub activity route integrations',
      'Dashboard, onboarding, and AI-assisted readiness report generation',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'Firebase',
      'Redis',
      'Gemini AI',
    ],
    githubUrl: 'https://github.com/tramsai09-tech/PlacementIQ',
    previewVariant: 'placementiq',
    status: 'GitHub',
    ownershipLabel: 'Team / Collaborative Project',
    contributionNote:
      'Collaborative team repository (originated under tramsai09-tech/PlacementIQ); individual module attribution kept transparent without overclaiming.',
  },
  {
    id: 'farmflow',
    name: 'FarmFlow',
    tagline: 'Farm-to-Market Decision Support',
    categories: ['AgriTech', 'Full Stack', 'AI / ML'],
    shortDescription:
      'An agriculture decision-support platform empowering farmers with wholesale market benchmarks, net-return optimization, and direct buyer matching.',
    problemSolved:
      'Smallholder farmers face price asymmetry, high transport costs, and post-harvest spoilage risks without real-time wholesale insight or direct buyer matching.',
    objective:
      'Help farmers evaluate where, when, and how much to sell by combining historical AGMARKNET market trends, logistics expenses, and compatible buyer demand.',
    architectureSummary:
      'Decoupled Flutter (Dart) mobile application communicating via REST APIs with a Node.js + Express + MongoDB server and a Python FastAPI ML microservice (CatBoost & Scikit-learn).',
    keyFeatures: [
      'AGMARKNET historical market price & trend analysis across regions',
      'Smart buyer matching by crop variety, quality grade, and required volume',
      'Net-return optimization factoring in distance, transport cost, and spoilage risk',
      'Partial quantity allocation across multiple buyers with role-based dashboards',
    ],
    techStack: [
      'Dart',
      'Flutter',
      'Python',
      'FastAPI',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Jithamanyu0210/FarmFlow',
    previewVariant: 'farmflow',
    status: 'GitHub',
    ownershipLabel: 'Team / Collaborative Project',
    contributionNote:
      'Collaborative farm-to-market platform repository forked and explored for full-stack + ML decision support.',
  },
  {
    id: 'truthlens-ai',
    name: 'TruthLens AI',
    tagline: 'AI-Assisted Real-Time Misinformation Detection',
    categories: ['AI / ML'],
    shortDescription:
      'An AI-assisted real-time news verification backend designed to ingest headlines, classify claims using transformer models, and retrieve semantic fact evidence.',
    problemSolved:
      'Rapidly spreading online headlines make manual verification slow, creating a need for automated claim classification and semantic similarity retrieval.',
    objective:
      'Process incoming news claims through an NLP pipeline and stream verification updates over WebSockets to a real-time client interface.',
    architectureSummary:
      'Python FastAPI backend with WebSocket broadcasting, NewsAPI ingestion (with fallback simulation), RoBERTa classification, Sentence-Transformers + FAISS similarity search, spaCy preprocessing, and MongoDB (Motor). Frontend exists as an unlinked submodule in the repository.',
    keyFeatures: [
      'News claim ingestion via NewsAPI with simulated fallback mode',
      'NLP text preprocessing (spaCy) and transformer-based claim classification (RoBERTa)',
      'Semantic fact retrieval powered by Sentence-Transformers and FAISS',
      'Real-time FastAPI WebSocket streaming of processed claim results',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'Transformers',
      'Sentence-Transformers',
      'FAISS',
      'spaCy',
      'MongoDB',
    ],
    githubUrl: 'https://github.com/Jithamanyu0210/truthlens-ai',
    previewVariant: 'truthlens',
    status: 'Backend / In Development',
    ownershipLabel: 'Team / Collaborative Project',
    contributionNote:
      'Collaborative repository with implemented Python/FastAPI AI backend; the frontend directory is currently an unlinked submodule.',
  },
];
