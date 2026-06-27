import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { projects, filters } from '../data/projects';
import './Projects.css';

const Projects = () => {
  const [active, setActive] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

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

            <div className="project-card__body">
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>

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
