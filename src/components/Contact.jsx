import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'error'

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate sending (replace with EmailJS or backend)
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: 'mail',
      label: 'Email',
      value: 'junaidmuneer9549@gmail.com',
      href: 'mailto:junaidmuneer9549@gmail.com',
    },
    {
      icon: 'code',
      label: 'GitHub',
      value: 'github.com/Junaidmunir02096',
      href: 'https://github.com/Junaidmunir02096',
    },
    {
      icon: 'work',
      label: 'LinkedIn',
      value: 'linkedin.com/in/muhammad-junaid-munir02096',
      href: 'https://www.linkedin.com/in/muhammad-junaid-munir02096/',
    },
  ];

  return (
    <section className="contact reveal" id="contact">
      <div className="contact__text-center">
        <h2 className="section-heading">Initiate Contact</h2>
        <p className="contact__subtitle">
          Have a project in mind or want to collaborate? I'd love to hear from you.
          Let's build something exceptional together.
        </p>
      </div>

      <div className="contact__layout">
        {/* Info Cards */}
        <div className="contact__info">
          {contactInfo.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="contact__info-card glass-panel"
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              <div className="contact__info-icon">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <p className="contact__info-label">{item.label}</p>
                <p className="contact__info-value">{item.value}</p>
              </div>
              <span className="material-symbols-outlined contact__info-arrow">arrow_forward</span>
            </a>
          ))}

          {/* Availability Badge */}
          <div className="contact__avail glass-panel">
            <div className="contact__avail-dot" />
            <div>
              <p className="contact__avail-title">Currently Available</p>
              <p className="contact__avail-sub">Open to freelance & remote roles</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="contact__form glass-panel" onSubmit={handleSubmit} noValidate>
          <div className="contact__form-row">
            <div className="contact__field">
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder=" "
                className="contact__input"
              />
              <label htmlFor="name" className="contact__label">Your Name</label>
            </div>
            <div className="contact__field">
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder=" "
                className="contact__input"
              />
              <label htmlFor="email" className="contact__label">Email Address</label>
            </div>
          </div>

          <div className="contact__field">
            <input
              id="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder=" "
              className="contact__input"
            />
            <label htmlFor="subject" className="contact__label">Subject (optional)</label>
          </div>

          <div className="contact__field">
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder=" "
              className="contact__input contact__textarea"
            />
            <label htmlFor="message" className="contact__label">Your Message</label>
          </div>

          <button
            type="submit"
            className={`btn-glow contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`}
            disabled={status === 'sending' || status === 'sent'}
          >
            {status === 'sending' ? (
              <>
                <span className="contact__spinner" />
                Sending...
              </>
            ) : status === 'sent' ? (
              <>
                <span className="material-symbols-outlined" style={{fontSize:'18px'}}>check_circle</span>
                Message Sent!
              </>
            ) : (
              <>
                Send Transmission
                <span className="material-symbols-outlined" style={{fontSize:'18px'}}>send</span>
              </>
            )}
          </button>

          {status === 'sent' && (
            <p className="contact__success">
              ✅ Thanks! I'll get back to you within 24 hours.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
