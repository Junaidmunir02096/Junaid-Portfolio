import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'NexShop E-Commerce Platform',
    description: 'A full-featured e-commerce web app with product catalog, cart management, secure checkout, and real-time inventory tracking. Built with React.js and optimized for sub-2s load times.',
    image: '/project_ecommerce.png',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS'],
    category: 'Web Apps',
    live: '#',
    source: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'ConnectSphere Social App',
    description: 'A modern social media platform with real-time feeds, stories, direct messaging, and user authentication. Mobile-first responsive design with Framer Motion animations.',
    image: '/project_social.png',
    tags: ['Vue.js', 'Framer Motion', 'JavaScript'],
    category: 'Web Apps',
    live: '#',
    source: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'DataPulse Analytics Dashboard',
    description: 'A comprehensive SaaS analytics dashboard featuring real-time charts, KPI tracking, revenue metrics, and exportable reports. Built with performance optimization for enterprise scale.',
    image: '/project_dashboard.png',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    category: 'UI/UX',
    live: '#',
    source: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'QuickBite — Food Delivery App',
    description: 'A React Native mobile application for food delivery with real-time order tracking, restaurant discovery, map integration, and smooth micro-animations throughout.',
    image: '/project_mobile.png',
    tags: ['React Native', 'JavaScript', 'Framer Motion'],
    category: 'Animations',
    live: '#',
    source: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'DevFolio — Portfolio Builder',
    description: 'A drag-and-drop portfolio builder for developers. Users can select templates, customize layouts, and deploy their portfolio in minutes. Features animated sections and glassmorphism UI.',
    image: '/project_portfolio.png',
    tags: ['Vue.js', 'Tailwind CSS', 'JavaScript'],
    category: 'UI/UX',
    live: '#',
    source: '#',
    featured: false,
  },
];

const filters = ['All', 'Web Apps', 'UI/UX', 'Animations'];

const Projects = () => {
  const [active, setActive] = useState('All');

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
                <a href={p.live} className="project-card__link project-card__link--primary">
                  <span className="material-symbols-outlined" style={{fontSize:'16px'}}>open_in_new</span>
                  Live Demo
                </a>
                <a href={p.source} className="project-card__link project-card__link--secondary">
                  <span className="material-symbols-outlined" style={{fontSize:'16px'}}>code</span>
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
