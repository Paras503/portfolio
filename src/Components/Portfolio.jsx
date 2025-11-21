import React from 'react';

export default function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop',
      description: 'Full-stack e-commerce solution with React and Node.js'
    },
    {
      title: 'Task Manager App',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
      description: 'Productivity app with real-time synchronization'
    },
    {
      title: 'Portfolio Website',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
      description: 'Modern portfolio design with animations'
    },
    {
      title: 'Weather Dashboard',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop',
      description: 'Real-time weather tracking application'
    },
    {
      title: 'Social Media App',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      description: 'Social networking platform with chat features'
    },
    {
      title: 'Restaurant Booking',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      description: 'Online reservation system for restaurants'
    }
  ];

  return (
    <div className="section">
      <h1 className="section-title">Portfolio</h1>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-overlay">
                <span className="project-category">{project.category}</span>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}