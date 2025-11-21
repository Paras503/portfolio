import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile-section">
        <div className="avatar-container">
          <img 
            src="/paras.jpg" 
            alt="Paras Mahato" 
            className="avatar"
          />
        </div>
        <h2 className="profile-name">Paras Mahato</h2>
        <p className="profile-title">Web Developer</p>
      </div>

      <div className="contact-info">
        <div className="contact-item">
          <FaEnvelope className="contact-icon" />
          <div>
            <p className="contact-label">Email</p>
            <p className="contact-value">paras@example.com</p>
          </div>
        </div>
        <div className="contact-item">
          <FaPhone className="contact-icon" />
          <div>
            <p className="contact-label">Phone</p>
            <p className="contact-value">+977 9746649864</p>
          </div>
        </div>
        <div className="contact-item">
          <FaMapMarkerAlt className="contact-icon" />
          <div>
            <p className="contact-label">Location</p>
            <p className="contact-value">Kathmandu, Nepal</p>
          </div>
        </div>
      </div>

      <div className="social-links">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
          <FaGithub />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
          <FaLinkedin />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
          <FaTwitter />
        </a>
      </div>

      <button className="download-btn" onClick={() => alert('Downloading CV...')}>
        <FaDownload style={{ marginRight: '8px' }} />
        Download CV
      </button>
    </aside>
  );
}