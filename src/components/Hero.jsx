import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const titles = ['Frontend Developer', 'React.js Engineer', 'UI/UX Craftsman', 'Vue.js Specialist'];
  const typingRef = useRef(null);

  useEffect(() => {
    const title = titles[titleIdx];
    let i = 0;
    let deleting = false;

    const type = () => {
      if (!deleting && i <= title.length) {
        setTypedText(title.slice(0, i));
        i++;
        typingRef.current = setTimeout(type, 90);
      } else if (!deleting && i > title.length) {
        deleting = true;
        typingRef.current = setTimeout(type, 1800);
      } else if (deleting && i >= 0) {
        setTypedText(title.slice(0, i));
        i--;
        typingRef.current = setTimeout(type, 45);
      } else {
        deleting = false;
        setTitleIdx(prev => (prev + 1) % titles.length);
      }
    };

    typingRef.current = setTimeout(type, 200);
    return () => clearTimeout(typingRef.current);
  }, [titleIdx]);

  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '15+', label: 'Projects Built' },
    { value: '10+', label: 'Happy Clients' },
    { value: '99%', label: 'Client Satisfaction' },
  ];

  return (
    <section className="hero reveal" id="home">
      <div className="hero__content">
        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for freelance work
        </div>

        {/* Headline */}
        <h1 className="hero__headline text-gradient">
          Crafting Scalable<br />
          Digital Experiences
        </h1>

        {/* Typed Subtitle */}
        <p className="hero__typed">
          <span className="hero__typed-text">{typedText}</span>
          <span className="hero__typed-cursor" />
        </p>

        {/* Description */}
        <p className="hero__description">
          Hi, I'm <strong>Muhammad Junaid Munir</strong> — a passionate Frontend Developer
          building pixel-perfect, high-performance web & mobile applications. I transform
          complex ideas into clean, scalable, and beautifully animated interfaces using
          React.js, Vue.js, and React Native.
        </p>

        {/* CTAs */}
        <div className="hero__ctas">
          <a href="#work" className="btn-glow">
            <span className="material-symbols-outlined" style={{fontSize:'18px'}}>rocket_launch</span>
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            <span className="material-symbols-outlined" style={{fontSize:'18px'}}>mail</span>
            Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          {stats.map(s => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value text-gradient">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Side */}
      <div className="hero__photo-side">
        {/* Decorative rings */}
        <div className="hero__ring hero__ring--1" />
        <div className="hero__ring hero__ring--2" />
        <div className="hero__ring hero__ring--3" />

        {/* Glowing blobs */}
        <div className="hero__blob hero__blob--purple" />
        <div className="hero__blob hero__blob--cyan" />

        {/* Photo frame */}
        <div className="hero__photo-frame glass-panel">
          <img
            src="/photo.png"
            alt="Muhammad Junaid Munir — Frontend Developer"
            className="hero__photo"
          />
          {/* Floating tech badges */}
          <div className="hero__float-badge hero__float-badge--top">
            <span className="material-symbols-outlined" style={{fontSize:'16px', color:'#8B5CF6'}}>code</span>
            React.js
          </div>
          <div className="hero__float-badge hero__float-badge--bottom">
            <span className="material-symbols-outlined" style={{fontSize:'16px', color:'#4cd7f6'}}>smartphone</span>
            React Native
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
