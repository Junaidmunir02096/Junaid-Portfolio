import React from 'react';
import { timeline } from '../data/experience';
import './Experience.css';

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
          <div className={`timeline__marker timeline__marker--${item.color}`}>
            <div className={`timeline__marker-dot timeline__marker-dot--${item.color}`} />
          </div>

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
