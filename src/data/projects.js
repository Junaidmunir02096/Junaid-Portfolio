export const projects = [
  {
    id: 1,
    title: 'LifeStream — Blood Donation Platform',
    description: 'A responsive web platform designed to streamline blood donation requests and scheduling. Facilitates quick connections between active donors, hospitals, and recipients with real-time filtering.',
    image: '/project_blood_donation.png',
    tags: ['React.js', 'SCSS', 'Context API', 'LocalStorage', 'Axios'],
    category: 'Web Apps',
    live: 'https://blooddonationwebsite-nu.vercel.app/',
    source: 'https://github.com/Junaidmunir02096/Blood-Donation-Website',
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
    source: 'https://github.com/Junaidmunir02096/School-mahagement-system',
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
    source: 'https://github.com/Junaidmunir02096/Vue-Js-E-commerce-Project',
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
    title: 'CoffeeApp — Premium React Native Coffee Ordering Application',
    description: 'Developed a cross-platform coffee ordering application using React Native, Expo, Redux Toolkit, and React Navigation. Built a dynamic product catalog with category filtering, real-time search, product detail screens, favorites management, shopping cart functionality, and order history tracking.',
    image: '/project_coffee.png',
    tags: ['React Native', 'Expo SDK 54', 'Redux Toolkit'],
    category: 'Mobile Apps',
    live: '#',
    source: 'https://github.com/Junaidmunir02096/Coffee-App',
    featured: true,
    techStackDetails: ['React Native', 'Expo SDK 54', 'Redux Toolkit', 'React Navigation', 'React Native SVG', 'Lottie Animations', 'Linear Gradient', 'JavaScript'],
    keyFeatures: [
      'Dynamic coffee and beans catalog with category-based filtering and search',
      'Product detail screen with size-based pricing and favorite management',
      'Redux-powered shopping cart with quantity controls and real-time badge updates',
      'Order history and favorites management',
      'Smooth navigation using Stack and Bottom Tab Navigation',
      'Premium dark-themed UI with gradients, animations, SVGs, and responsive layouts'
    ],
    highlights: [
      'Designed a premium dark-themed UI using custom SVGs and Lottie animations',
      'Implemented robust state management for the cart and user favorites using Redux Toolkit',
      'Configured responsive screen layouts compatible with both iOS and Android platforms'
    ]
  },
];

export const filters = ['All', 'Web Apps', 'Mobile Apps'];
