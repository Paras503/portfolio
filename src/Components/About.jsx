import React from 'react';

export default function About() {
  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'High-quality development of sites at the professional level'
    },
    {
      icon: '🎨',
      title: 'Web Design',
      description: 'Modern and high-quality design made at a professional level'
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'Professional development of applications for iOS and Android'
    },
    {
      icon: '📸',
      title: 'Photography',
      description: 'I make high-quality photos of any category at a professional level'
    }
  ];

  return (
    <div className="section">
      <h1 className="section-title">About Me</h1>
      <div className="card">
        <p className="paragraph">
          I'm a web developer and UI/UX Designer from Nepal, working in web development and print media. I enjoy turning complex problems into simple, beautiful and intuitive designs.
        </p>
        <p className="paragraph">
          My job is to build your website so that it is functional and user-friendly but at the same time attractive. Moreover, I add personal touch to your product and make sure that it is eye-catching and easy to use. My aim is to bring across your message and identity in the most creative way. I created web design for many famous brand companies.
        </p>
      </div>

      <h2 className="sub-title">What I'm Doing</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}