import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="section">
      <h1 className="section-title">Contact</h1>
      <div className="card">
        <div className="contact-form">
          <div className="form-row">
            <input 
              type="text" 
              name="name"
              placeholder="Full name" 
              className="input"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input 
              type="email" 
              name="email"
              placeholder="Email address" 
              className="input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <textarea 
            name="message"
            placeholder="Your Message" 
            rows="6" 
            className="textarea"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button onClick={handleSubmit} className="submit-btn">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}