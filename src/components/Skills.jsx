import React from 'react';
import { skills } from '../data/skills';
import JSLogo from './icons/JSLogo';
import ReactLogo from './icons/ReactLogo';
import VueLogo from './icons/VueLogo';
import ReactNativeLogo from './icons/ReactNativeLogo';
import TailwindLogo from './icons/TailwindLogo';
import FramerLogo from './icons/FramerLogo';
import TypeScriptLogo from './icons/TypeScriptLogo';
import GitHubLogo from './icons/GitHubLogo';
import './Skills.css';

const icons = {
  JSLogo,
  ReactLogo,
  VueLogo,
  ReactNativeLogo,
  TailwindLogo,
  FramerLogo,
  TypeScriptLogo,
  GitHubLogo
};

const Skills = () => (
  <section className="skills reveal" id="skills">
    <h2 className="section-heading">Technical Arsenal</h2>
    <div className="skills__grid">
      {skills.map((skill) => {
        const IconComponent = icons[skill.iconName];
        return (
          <div
            key={skill.name}
            className="skill-card glass-panel"
            style={{ '--skill-color': skill.color }}
          >
            <div className="skill-card__bg-glow" />

            <div className="skill-card__front">
              <div className="skill-card__icon">
                {IconComponent ? <IconComponent /> : null}
              </div>
              <div className="skill-card__info">
                <h4 className="skill-card__name">{skill.name}</h4>
              </div>
            </div>

            <div className="skill-card__detail">
              <p>{skill.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  </section>
);

export default Skills;
