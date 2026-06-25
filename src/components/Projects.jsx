import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './Projects.css';

const projects = [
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
    title: 'NexShop E-Commerce Platform',
    description: 'A full-featured e-commerce web app with product catalog, cart management, secure checkout, and real-time inventory tracking. Built with React.js and optimized for sub-2s load times.',
    image: '/project_ecommerce.png',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS'],
    category: 'Web Apps',
    live: '#',
    source: '#',
    featured: true,
    techStackDetails: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Axios', 'Stripe API'],
    keyFeatures: [
      'Product catalog with grid/list view and dynamic search/filter',
      'Fully functional shopping cart with stock limit checking',
      'Secure checkout integration demo',
      'Dynamic order tracking and purchase history'
    ],
    highlights: [
      'Optimized sub-2s initial load time using React code-splitting',
      'Fully responsive glassmorphism e-commerce UI design',
      'State management handled efficiently with Redux Toolkit'
    ]
  },
  {
    id: 3,
    title: 'ConnectSphere Social App',
    description: 'A modern social media platform with real-time feeds, stories, direct messaging, and user authentication. Mobile-first responsive design with Framer Motion animations.',
    image: '/project_social.png',
    tags: ['Vue.js', 'Framer Motion', 'JavaScript'],
    category: 'Web Apps',
    live: '#',
    source: '#',
    featured: false,
    techStackDetails: ['Vue.js 3', 'Pinia', 'SCSS', 'Framer Motion', 'Firebase'],
    keyFeatures: [
      'Real-time newsfeed with image/text posts',
      'Direct messaging with web sockets / real-time DB',
      'User profiles, custom bio, and profile picture uploads',
      'Like, comment, and sharing interaction system'
    ],
    highlights: [
      'Designed interactive micro-animations for post actions',
      'Configured serverless Firebase authentication and hosting',
      'Implemented dynamic infinite scroll optimization'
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
  {
    id: 5,
    title: 'QuickBite — Food Delivery App',
    description: 'A React Native mobile application for food delivery with real-time order tracking, restaurant discovery, map integration, and smooth micro-animations throughout.',
    image: '/project_mobile.png',
    tags: ['React Native', 'JavaScript', 'Framer Motion'],
    category: 'Animations',
    live: '#',
    source: '#',
    featured: false,
    techStackDetails: ['React Native', 'Expo', 'Google Maps API', 'Framer Motion'],
    keyFeatures: [
      'Geolocated restaurant search and menu browsing',
      'Real-time delivery progress bar and map tracking',
      'In-app checkout with mock payment gateway',
      'User reviews and rating system for food items'
    ],
    highlights: [
      'Achieved consistent 60 FPS mobile transitions and navigation',
      'Integrated location coordinates with custom map markers',
      'Built cross-platform support for both iOS and Android'
    ]
  },
  {
    id: 6,
    title: 'DevFolio — Portfolio Builder',
    description: 'A drag-and-drop portfolio builder for developers. Users can select templates, customize layouts, and deploy their portfolio in minutes. Features animated sections and glassmorphism UI.',
    image: '/project_portfolio.png',
    tags: ['Vue.js', 'Tailwind CSS', 'JavaScript'],
    category: 'UI/UX',
    live: '#',
    source: '#',
    featured: false,
    techStackDetails: ['Vue.js', 'Pinia', 'Tailwind CSS', 'HTML5 Drag & Drop'],
    keyFeatures: [
      'Drag-and-drop canvas for layout construction',
      'Live HTML preview and CSS styling sidebar',
      'Instant code generation and static build deployment',
      'Multiple pre-designed typography and color themes'
    ],
    highlights: [
      'Engineered robust layout saving and loading state parser',
      'Created simple templates for instant developer profile setups',
      'Enabled responsive viewport simulations within editing page'
    ]
  },
];

const filters = ['All', 'Web Apps', 'UI/UX', 'Animations'];

const Projects = () => {
  const [active, setActive] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section className="projects reveal" id="work">
      <div className="projects__header">
        <h2 className="section-heading">Selected Work</h2>
        <div className="projects__filters">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`projects__filter ${active === f ? 'projects__filter--active' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="projects__grid">
        {filtered.map((p, i) => (
          <div
            key={p.id}
            className={`project-card glass-panel ${p.featured ? 'project-card--featured' : ''}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Image */}
            <div className="project-card__img-wrap">
              <img
                src={p.image}
                alt={p.title}
                className="project-card__img"
                loading="lazy"
              />
              <div className="project-card__img-overlay" />
              {p.featured && (
                <span className="project-card__featured-badge">
                  <span className="material-symbols-outlined" style={{fontSize:'14px'}}>star</span>
                  Featured
                </span>
              )}
            </div>

            {/* Body */}
            <div className="project-card__body">
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>

              {/* Tags */}
              <div className="project-card__tags">
                {p.tags.map((tag, j) => (
                  <span
                    key={tag}
                    className={`tag ${j === 0 ? 'tag-primary' : j === 1 ? 'tag-secondary' : 'tag-neutral'}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="project-card__links">
                <a 
                  href={p.live} 
                  target={p.live.startsWith('http') ? '_blank' : undefined} 
                  rel={p.live.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="project-card__link project-card__link--primary"
                >
                  <span className="material-symbols-outlined" style={{fontSize:'16px'}}>open_in_new</span>
                  Live Demo
                </a>
                <a 
                  href={p.source} 
                  target={p.source.startsWith('http') ? '_blank' : undefined} 
                  rel={p.source.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="project-card__link project-card__link--secondary"
                >
                  <span className="material-symbols-outlined" style={{fontSize:'16px'}}>code</span>
                  Source Code
                </a>
                <button 
                  onClick={() => setSelectedProject(p)} 
                  className="project-card__link project-card__link--info"
                >
                  <span className="material-symbols-outlined" style={{fontSize:'16px'}}>info</span>
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Glassmorphic Project Details Modal */}
      {selectedProject && createPortal(
        <div className="project-modal" onClick={() => setSelectedProject(null)}>
          <div className="project-modal__content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="project-modal__close" onClick={() => setSelectedProject(null)}>
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="project-modal__body">
              <div className="project-modal__img-wrap">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
              
              <div className="project-modal__details">
                <span className="project-modal__category">{selectedProject.category}</span>
                <h3 className="project-modal__title">{selectedProject.title}</h3>
                <p className="project-modal__desc">{selectedProject.description}</p>
                
                {selectedProject.keyFeatures && (
                  <div className="project-modal__section">
                    <h4>Key Features</h4>
                    <ul>
                      {selectedProject.keyFeatures.map((f, i) => (
                        <li key={i}>
                          <span className="material-symbols-outlined check-icon">check_circle</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.highlights && (
                  <div className="project-modal__section">
                    <h4>Key Highlights</h4>
                    <ul>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i}>
                          <span className="material-symbols-outlined star-icon">star</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {selectedProject.techStackDetails && (
                  <div className="project-modal__section">
                    <h4>Tech Stack</h4>
                    <div className="project-modal__tags">
                      {selectedProject.techStackDetails.map((tag) => (
                        <span key={tag} className="tag tag-secondary">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="project-modal__links">
                  <a 
                    href={selectedProject.live} 
                    target={selectedProject.live.startsWith('http') ? '_blank' : undefined} 
                    rel={selectedProject.live.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn-glow"
                  >
                    <span className="material-symbols-outlined">open_in_new</span>
                    Live Demo
                  </a>
                  <a 
                    href={selectedProject.source} 
                    target={selectedProject.source.startsWith('http') ? '_blank' : undefined} 
                    rel={selectedProject.source.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn-outline"
                  >
                    <span className="material-symbols-outlined">code</span>
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;
