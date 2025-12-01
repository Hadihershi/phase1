import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) errs.email = 'Invalid email.';
    if (!form.message.trim()) errs.message = 'Message is required.';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setForm({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      {submitted ? (
        <div className="success-message">
          <h3>✅ Thank you for your message!</h3>
          <p>We'll get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input 
              type="text" 
              id="name"
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              placeholder="Your name"
            />
            {errors.name ? <span className="error">{errors.name}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input 
              type="email" 
              id="email"
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              placeholder="your.email@example.com"
            />
            {errors.email ? <span className="error">{errors.email}</span> : null}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message:</label>
            <textarea 
              id="message"
              name="message" 
              value={form.message} 
              onChange={handleChange} 
              rows="5"
              placeholder="Your message"
            />
            {errors.message ? <span className="error">{errors.message}</span> : null}
          </div>

          <button type="submit">Send</button>
        </form>
      )}
    </div>
  );
};

export default Contact;
