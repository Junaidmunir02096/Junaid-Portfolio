import React, { useState } from 'react';
import { contactInfo } from '../data/contact';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = 'Please enter your name';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) {
      newErrors.message = 'Please enter your message';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('sending');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "f8285d17-e891-4841-8c14-266b57f7f2a8";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          subject: form.subject || "New Portfolio Contact Message",
          message: form.message
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('sent');
        setShowModal(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(null), 5000);
      } else {
        console.error("Web3Forms Error:", result);
        setStatus('error');
        setTimeout(() => setStatus(null), 5000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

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

          <div className="contact__avail glass-panel">
            <div className="contact__avail-dot" />
            <div>
              <p className="contact__avail-title">Currently Available</p>
              <p className="contact__avail-sub">Open to full-time & remote roles</p>
            </div>
          </div>
        </div>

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
                className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
              />
              <label htmlFor="name" className="contact__label">Your Name</label>
              {errors.name && (
                <span className="contact__error-text">
                  <span className="material-symbols-outlined" style={{fontSize: '14px'}}>error</span>
                  {errors.name}
                </span>
              )}
            </div>
            <div className="contact__field">
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder=" "
                className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
              />
              <label htmlFor="email" className="contact__label">Email Address</label>
              {errors.email && (
                <span className="contact__error-text">
                  <span className="material-symbols-outlined" style={{fontSize: '14px'}}>error</span>
                  {errors.email}
                </span>
              )}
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
              className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
            />
            <label htmlFor="message" className="contact__label">Your Message</label>
            {errors.message && (
              <span className="contact__error-text">
                <span className="material-symbols-outlined" style={{fontSize: '14px'}}>error</span>
                {errors.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={`btn-glow contact__submit ${status === 'sending' ? 'contact__submit--sending' : status === 'error' ? 'contact__submit--error' : ''}`}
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
            ) : status === 'error' ? (
              <>
                <span className="material-symbols-outlined" style={{fontSize:'18px'}}>error</span>
                Error! Try Again
              </>
            ) : (
              <>
                Send Message
                <span className="material-symbols-outlined" style={{fontSize:'18px'}}>send</span>
              </>
            )}
          </button>
        </form>
      </div>

      {showModal && (
        <div className="contact__modal-overlay" onClick={() => setShowModal(false)}>
          <div className="contact__modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="contact__modal-icon">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <h3 className="contact__modal-title">Thank You!</h3>
            <p className="contact__modal-message">
              Thanks! I will get back to you within 24 hours.
            </p>
            <button className="btn-glow contact__modal-btn" onClick={() => setShowModal(false)}>
              Dismiss
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
