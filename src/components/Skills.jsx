import React from 'react';
import './Skills.css';

const skills = [
  {
    name: 'JavaScript',
    level: 'Expert',
    levelColor: 'secondary',
    color: '#F7DF1E',
    icon: '⚡',
    detail: 'ES6+, async/await, closures, event loop, DOM manipulation, performance patterns.',
  },
  {
    name: 'React.js',
    level: 'Advanced',
    levelColor: 'primary',
    color: '#61DAFB',
    icon: '⚛️',
    detail: 'Hooks, Context, Redux, React Query, code splitting, performance optimization.',
  },
  {
    name: 'Vue.js',
    level: 'Advanced',
    levelColor: 'primary',
    color: '#42B883',
    icon: '🟢',
    detail: 'Composition API, Vuex, Vue Router, Pinia, component architecture, SSR with Nuxt.',
  },
  {
    name: 'React Native',
    level: 'Intermediate',
    levelColor: 'neutral',
    color: '#61DAFB',
    icon: '📱',
    detail: 'Cross-platform mobile apps, Expo, navigation, native modules, animations.',
  },
  {
    name: 'Tailwind CSS',
    level: 'Expert',
    levelColor: 'secondary',
    color: '#06B6D4',
    icon: '🎨',
    detail: 'Utility-first design systems, custom configs, JIT, responsive layouts, dark mode.',
  },
  {
    name: 'Framer Motion',
    level: 'Advanced',
    levelColor: 'primary',
    color: '#FF0055',
    icon: '✨',
    detail: 'Page transitions, scroll animations, gesture-based interactions, layout animations.',
  },
  {
    name: 'TypeScript',
    level: 'Intermediate',
    levelColor: 'neutral',
    color: '#3178C6',
    icon: '📘',
    detail: 'Strict typing, generics, utility types, type-safe APIs and component props.',
  },
  {
    name: 'Git & DevOps',
    level: 'Advanced',
    levelColor: 'primary',
    color: '#F1502F',
    icon: '🔧',
    detail: 'Git workflow, CI/CD pipelines, Vercel/Netlify deployments, Docker basics.',
  },
];

const levelMap = {
  secondary: 'tag-secondary',
  primary: 'tag-primary',
  neutral: 'tag-neutral',
};

const Skills = () => (
  <section className="skills reveal" id="skills">
    <h2 className="section-heading">Technical Arsenal</h2>
    <div className="skills__grid">
      {skills.map((skill) => (
        <div
          key={skill.name}
          className="skill-card glass-panel"
          style={{ '--skill-color': skill.color }}
        >
          {/* Hover color overlay */}
          <div className="skill-card__bg-glow" />

          {/* Icon + Name */}
          <div className="skill-card__front">
            <div className="skill-card__icon">{skill.icon}</div>
            <div className="skill-card__info">
              <h4 className="skill-card__name">{skill.name}</h4>
              <span className={`tag ${levelMap[skill.levelColor]}`}>{skill.level}</span>
            </div>
          </div>

          {/* Hover Details */}
          <div className="skill-card__detail">
            <p>{skill.detail}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
