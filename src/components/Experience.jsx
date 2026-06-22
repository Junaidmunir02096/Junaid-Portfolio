import React from 'react';
import './Experience.css';

const timeline = [
  {
    role: 'Frontend Developer',
    company: 'Freelance & Remote',
    period: '2023 – Present',
    color: 'primary',
    desc: 'Designing and building high-performance React.js and Vue.js web applications for international clients. Delivering scalable SPAs, responsive UIs, and pixel-perfect implementations from Figma designs.',
    achievements: ['Built 10+ production-grade web apps', 'Achieved <2s load times via code splitting & lazy loading', 'Integrated REST & GraphQL APIs'],
  },
  {
    role: 'Junior Frontend Developer',
    company: 'Tech Startup (Lahore)',
    period: '2022 – 2023',
    color: 'secondary',
    desc: 'Developed responsive UI components with React.js and Tailwind CSS. Collaborated with designers to implement interactive animations using Framer Motion and maintained clean, scalable codebases.',
    achievements: ['Improved page performance by 35%', 'Shipped Framer Motion animation library', 'Mentored 2 junior developers'],
  },
  {
    role: 'Frontend Intern',
    company: 'Digital Agency',
    period: '2021 – 2022',
    color: 'primary',
    desc: 'Started my journey building websites using HTML, CSS, and vanilla JavaScript. Learned React fundamentals, component-based architecture, and modern best practices in web development.',
    achievements: ['Completed 5+ client website projects', 'Learned React & Vue.js foundations', 'Deployed apps on Vercel & Netlify'],
  },
];

const Experience = () => (
  <section className="experience reveal" id="experience">
    <h2 className="section-heading">My Journey</h2>

    <div className="timeline">
      <div className="timeline__line" />

      {timeline.map((item, i) => (
        <div
          key={i}
          className={`timeline__node ${i % 2 === 0 ? 'timeline__node--left' : 'timeline__node--right'}`}
        >
          {/* Marker */}
          <div className={`timeline__marker timeline__marker--${item.color}`}>
            <div className={`timeline__marker-dot timeline__marker-dot--${item.color}`} />
          </div>

          {/* Card */}
          <div className="timeline__card glass-panel">
            <div className="timeline__card-header">
              <div>
                <h3 className="timeline__role">{item.role}</h3>
                <p className={`timeline__company timeline__company--${item.color}`}>{item.company}</p>
              </div>
              <span className={`timeline__period tag tag-${item.color}`}>{item.period}</span>
            </div>
            <p className="timeline__desc">{item.desc}</p>
            <ul className="timeline__achievements">
              {item.achievements.map((a, j) => (
                <li key={j} className="timeline__achievement">
                  <span className="timeline__achievement-dot" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
