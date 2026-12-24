import type { PortfolioData } from '../types/portfolio';

/**
 * Centralized Portfolio Content Store
 * ---------------------------------------------------------------------------
 * Swap text, screenshots, project details, skills, or experience entries here.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Pranay Patel',
    title: 'Full-Stack Developer · MCA Graduate',
    headline: 'I build fast, practical web apps and the APIs behind them.',
    summary:
      'Full-stack developer from Chikhli, Gujarat working across React, Angular, TypeScript, ASP.NET Core, and SQL. Focused on responsive UIs, REST APIs, and clean database design.',
    availability: 'Open to Full-Stack and Frontend Developer roles',
    aboutParagraphs: [
      'I hold a Master of Computer Applications (MCA) from The Maharaja Sayajirao University, Vadodara, following a Bachelor of Computer Applications (BCA) from the College of Applied Science and Professional Studies, Chikhli. My technical background spans front-end component architecture in Angular and React, backend development with ASP.NET Core and PHP, and relational database modeling in SQL Server and MySQL.',
      'Across industry training at Izonnet Web Solution and frontend engineering at Optimumbrew Technology, I worked on API integration, responsive UI systems, Fabric.js canvas graphics, and Core Web Vitals optimization. Alongside software engineering, I work as a Computer Resource Person at P M Shri Chikhli Kumarshala—helping students build practical computer fluency while managing school digital resources.',
    ],
    location: 'Chikhli, Gujarat, India',
    email: 'pranaypatel.work@gmail.com',
    resumeFileName: 'Pranay_Patel_Resume.pdf',
    socials: {
      linkedin: 'https://www.linkedin.com/in/pranay-patel-310192260/',
      github: 'https://github.com/Pranay1903',
    },
  },

  projects: [
    {
      id: 'box-office-buddies',
      title: 'Box-office Buddies',
      summary:
        'Responsive movie-ticket booking platform built with PHP and MySQL where users browse shows, select seats interactively, and confirm bookings with real-time seat availability.',
      year: 'Academic Project',
      category: 'Full-Stack',
      problem:
        'Cinema booking flows require clear show discovery and synchronized seat states so users never encounter conflicting seat selections during checkout.',
      personalContribution:
        'Designed and implemented the responsive front-end interface, interactive seat-selection grid, PHP server endpoints, and MySQL relational database schema.',
      implementedFeatures: [
        'Responsive show browsing across desktop and mobile viewports',
        'Interactive seat-selection matrix synchronized with live seat availability',
        'Integrated payment gateway flow and booking confirmation records',
      ],
      actualStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      architectureNotes:
        'Client-side DOM updates manage show selection and seat toggling, backed by PHP request handlers verifying seat status prior to payment confirmation.',
      databaseDetails:
        'Relational MySQL tables connecting shows, auditorium seat maps, reservations, and booking confirmations.',
      challenges:
        'Keeping seat selection legible on smaller viewports while preventing stale seat state prior to checkout.',
      solutions:
        'Structured a clean grid state model paired with server-side availability validation before persisting each booking.',
      illustrationVariant: 'ticketing-grid',
      // Drop your screenshot into public/images/boxoffice-buddies.png and uncomment:
      // imageUrl: '/images/boxoffice-buddies.png',
      screenshots: [],
    },
    {
      id: 'assignment-management-system',
      title: 'Assignment Management System',
      summary:
        'Role-based academic portal built with ASP.NET Core, Entity Framework, and SQL Server allowing teachers to evaluate assignments while students upload coursework and track deadlines.',
      year: 'Academic Project',
      category: 'Full-Stack',
      problem:
        'Classroom coursework tracking breaks down when assignment distribution, file submissions, grading, and deadline visibility are scattered across ad-hoc tools.',
      personalContribution:
        'Built the role-based portal using ASP.NET Core, Entity Framework, and SQL Server covering teacher evaluation and student submission workflows.',
      implementedFeatures: [
        'Role-based portal separation for teachers and students',
        'Teacher tools for assignment creation, grading, and written feedback',
        'Student submission uploads with clear deadline tracking',
      ],
      actualStack: ['ASP.NET Core', 'C#', 'Entity Framework', 'SQL Server'],
      architectureNotes:
        'Layered ASP.NET Core web application separating role-authorized controllers, Entity Framework models, and evaluation views.',
      databaseDetails:
        'SQL Server schema mapped via Entity Framework linking user roles, assignments, submission timestamps, grades, and feedback.',
      challenges:
        'Separating faculty evaluation permissions cleanly from student upload workflows without adding friction to deadline status checks.',
      solutions:
        'Implemented explicit role checks per action and unified status tracking across submission and grading stages.',
      illustrationVariant: 'academic-portal',
      // Drop your screenshot into public/images/assignment-management.png and uncomment:
      // imageUrl: '/images/assignment-management.png',
      screenshots: [],
    },
  ],

  experience: [
    {
      id: 'exp-kumarshala',
      role: 'Computer Resource Person',
      organization: 'P M Shri Chikhli Kumarshala',
      period: 'Nov 2025 – Present',
      isCurrent: true,
      responsibilities: [
        'Teach students basic computer concepts and practical computer skills.',
        "Manage and support the school's digital infrastructure and computer resources.",
        'Provide technical assistance for day-to-day digital and computer-related activities.',
      ],
    },
    {
      id: 'exp-optimumbrew',
      role: 'Jr Frontend Developer',
      organization: 'Optimumbrew Technology LLP',
      period: 'Jun 2025 – Sept 2025',
      isCurrent: false,
      responsibilities: [
        'Built responsive web apps using HTML, CSS, JS, TS, Angular, Bootstrap, and Angular Material.',
        'Improved performance with Core Web Vitals, used Fabric.js for graphics, and managed code with Git.',
      ],
      technologies: ['HTML', 'CSS', 'JS', 'TS', 'Angular', 'Bootstrap', 'Angular Material', 'Fabric.js', 'Git'],
    },
    {
      id: 'exp-izonnet',
      role: '.NET with Angular Developer Trainee',
      organization: 'Izonnet Web Solution Pvt. Ltd.',
      period: 'Jan 2025 – Apr 2025',
      isCurrent: false,
      responsibilities: [
        'Developed web applications using ASP.NET Core and Angular.',
        'Collaborated on API integration and front-end feature implementation.',
      ],
      technologies: ['ASP.NET Core', 'Angular', 'API Integration'],
    },
  ],

  education: [
    {
      id: 'edu-mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'The Maharaja Sayajirao University',
      location: 'Vadodara, Gujarat',
      period: 'Postgraduate',
      highlightsLabel: 'Relevant Coursework',
      highlights: ['Advanced Programming', 'Database Management Systems', 'Software Engineering'],
    },
    {
      id: 'edu-bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'College of Applied Science and Professional Studies',
      location: 'Chikhli, Gujarat',
      period: 'Undergraduate',
      highlightsLabel: 'Relevant Projects',
      highlights: ['Introduction to Programming', 'Object-Oriented Programming', 'Web Development'],
    },
  ],

  skillCategories: [
    {
      id: 'cat-frontend',
      title: 'Front-End',
      skills: [
        {
          id: 'skill-angular',
          name: 'Angular & Angular Material',
          level: 'practical',
          context: 'Production UI components and trainee full-stack work',
          experienceIds: ['exp-optimumbrew', 'exp-izonnet'],
        },
        {
          id: 'skill-ts-js',
          name: 'TypeScript & JavaScript',
          level: 'practical',
          context: 'Typed Angular apps and interactive DOM workflows',
          projectIds: ['box-office-buddies'],
          experienceIds: ['exp-optimumbrew'],
        },
        {
          id: 'skill-html-css',
          name: 'HTML, CSS & Bootstrap',
          level: 'practical',
          context: 'Responsive web layouts across work and academic projects',
          projectIds: ['box-office-buddies'],
          experienceIds: ['exp-optimumbrew'],
        },
        {
          id: 'skill-fabric',
          name: 'Fabric.js',
          level: 'practical',
          context: 'Canvas-based interactive graphics in frontend work',
          experienceIds: ['exp-optimumbrew'],
        },
        {
          id: 'skill-react',
          name: 'React',
          level: 'foundational',
          context: 'Component-driven SPA interfaces and personal web projects',
        },
      ],
    },
    {
      id: 'cat-backend',
      title: 'Back-End',
      skills: [
        {
          id: 'skill-aspnet',
          name: 'ASP.NET Core (C#)',
          level: 'practical',
          context: 'Role-based academic portal and API integration',
          projectIds: ['assignment-management-system'],
          experienceIds: ['exp-izonnet'],
        },
        {
          id: 'skill-ef',
          name: 'Entity Framework',
          level: 'practical',
          context: 'ORM data modeling and SQL Server persistence',
          projectIds: ['assignment-management-system'],
        },
        {
          id: 'skill-php',
          name: 'PHP',
          level: 'practical',
          context: 'Server-side booking logic and payment workflow',
          projectIds: ['box-office-buddies'],
        },
        {
          id: 'skill-node-java',
          name: 'Node.js & Java',
          level: 'foundational',
          context: 'Academic programming and server-side fundamentals',
        },
      ],
    },
    {
      id: 'cat-database',
      title: 'Database',
      skills: [
        {
          id: 'skill-sql-server',
          name: 'SQL Server',
          level: 'practical',
          context: 'Academic portal storage with Entity Framework',
          projectIds: ['assignment-management-system'],
        },
        {
          id: 'skill-mysql',
          name: 'MySQL',
          level: 'practical',
          context: 'Relational show schedules, seats, and bookings',
          projectIds: ['box-office-buddies'],
        },
      ],
    },
    {
      id: 'cat-tooling',
      title: 'Tooling',
      skills: [
        {
          id: 'skill-git',
          name: 'Git & GitHub',
          level: 'practical',
          context: 'Version control and collaborative engineering workflows',
          experienceIds: ['exp-optimumbrew'],
        },
        {
          id: 'skill-cwv',
          name: 'Core Web Vitals',
          level: 'practical',
          context: 'Frontend performance optimization in Angular apps',
          experienceIds: ['exp-optimumbrew'],
        },
      ],
    },
  ],
};
