export const projects = [
  {
    id: 1,
    title: 'LifeStream — Blood Donation Platform',
    description: 'A responsive web platform designed to streamline blood donation requests and scheduling. Facilitates quick connections between active donors, hospitals, and recipients with real-time filtering.',
    image: '/project_blood_donation.png',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    category: 'Web Apps',
    live: 'https://blooddonationwebsite-nu.vercel.app/',
    source: '#',
    featured: true,
    techStackDetails: ['React.js', 'Vite', 'SCSS', 'Context API', 'Axios', 'LocalStorage'],
    keyFeatures: [
      'Role-based authentication (Donor, Recipient, Admin)',
      'Donor search and blood request management',
      'Donation tracking and statistics dashboard',
      'Admin panel for managing users, donors, and requests',
      'Responsive design for mobile and desktop'
    ],
    highlights: [
      'Implemented complete CRUD operations with local data persistence',
      'Built scalable architecture for easy backend integration',
      'Designed responsive and user-friendly dashboard interfaces'
    ]
  },
  {
    id: 2,
    title: 'EduCore — School Management System',
    description: 'A full-featured React dashboard for managing students, teachers, attendance, finances, events, and cafeteria operations. Built with React, Redux Toolkit, Firebase, and Tailwind CSS.',
    image: '/project_educore.png',
    tags: ['React.js', 'Redux Toolkit', 'Firebase'],
    category: 'Web Apps',
    live: 'https://schoolmahagementsystem.vercel.app',
    source: '#',
    featured: true,
    techStackDetails: ['React.js', 'Redux Toolkit', 'Firebase', 'Tailwind CSS', 'Material UI', 'Recharts', 'Framer Motion', 'Vite'],
    keyFeatures: [
      'Secure Authentication (Email/Password & Google Login)',
      'Student & Teacher Management',
      'Attendance Tracking & Reports',
      'Finance Dashboard & Analytics',
      'School Calendar & Event Management',
      'Cafeteria Menu Management',
      'Internal Chat System',
      'Interactive Charts & Reports'
    ],
    highlights: [
      'Designed dynamic finance dashboard analytics utilizing Recharts',
      'Centralized school administrative workflows into a single interface',
      'Configured role-based access control and persistent cloud data'
    ]
  },
  {
    id: 3,
    title: 'Aura Mart — E-Commerce Application',
    description: 'A modern and responsive e-commerce web application built with Vue.js, Vuex, Vue Router, and Tailwind CSS. The platform provides a complete online shopping experience.',
    image: '/project_auramart.jpg',
    tags: ['Vue.js', 'Vuex', 'Tailwind CSS'],
    category: 'Web Apps',
    live: 'https://vue-js-e-commerce-project.vercel.app',
    source: '#',
    featured: false,
    techStackDetails: ['Vue.js', 'Vuex', 'Vue Router', 'Tailwind CSS', 'Axios', 'LocalStorage'],
    keyFeatures: [
      'Product catalog with dynamic product detail pages',
      'Rating and review system',
      'Shopping cart and checkout workflow',
      'Order history and invoice tracking',
      'Admin dashboard with full product CRUD operations',
      'Route protection and role-based access control',
      'Responsive UI with modern user experience'
    ],
    highlights: [
      'Integrated Vuex for robust, centralized state management of product catalogs and cart state',
      'Developed secure, dynamic routes with role-based dashboard access',
      'Designed fully responsive and modern UI using Tailwind CSS grid layouts'
    ]
  },
  {
    id: 4,
    title: 'DataPulse Analytics Dashboard',
    description: 'A comprehensive SaaS analytics dashboard featuring real-time charts, KPI tracking, revenue metrics, and exportable reports. Built with performance optimization for enterprise scale.',
    image: '/project_dashboard.png',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    category: 'UI/UX',
    live: '#',
    source: '#',
    featured: true,
    techStackDetails: ['React.js', 'Chart.js', 'Tailwind CSS', 'Context API', 'TypeScript'],
    keyFeatures: [
      'Interactive KPI dashboard showing sales, revenue, and churn',
      'Real-time charts with custom tooltips and zoom functions',
      'Exportable reports (PDF & CSV format)',
      'Multi-currency and date-range filters'
    ],
    highlights: [
      'Optimized rendering performance for datasets up to 10k rows',
      'Clean custom chart components wrapping vanilla chart libraries',
      'Fully customizable drag-and-drop widget layout'
    ]
  },
];

export const filters = ['All', 'Web Apps', 'UI/UX', 'Animations'];
