import React from 'react';

export default function Resume() {
  const education = [
    {
      year: '2019-2022',
      title: 'TAKSHAHILA ACADEMY',
      description: "+2 SCIENCE."
    },
    {
      year: '2022-......',
      title: 'SIDHHANATH SCENCE CAMPUS',
      description: 'Bachelor degree in Computer Science and Information Technology.'
    }
  ];

  const experience = [
   
    {
      year: '2023 - 2024',
      role: 'Full Stack Developer',
      company: 'Digital Agency',
      description: 'Developed custom web solutions for various clients'
    },
    {
      year: '2024 - ...',
      role: 'Junior Developer',
      company: 'StartUp Co.',
      description: 'Built responsive websites and learned modern frameworks'
    }
  ];

  const skills = [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Node.js', level: 80 },
    { name: 'TypeScript', level: 75 },
    { name: 'UI/UX Design', level: 70 }
  ];

  return (
    <div className="section">
      <h1 className="section-title">Resume</h1>
      
      <div className="card">
        <h2 className="sub-title">Education</h2>
        {education.map((edu, index) => (
          <div key={index} className="timeline-item">
            <span className="year">{edu.year}</span>
            <h3 className="timeline-title">{edu.title}</h3>
            <p className="timeline-desc">{edu.description}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="sub-title">Experience</h2>
        {experience.map((exp, index) => (
          <div key={index} className="timeline-item">
            <span className="year">{exp.year}</span>
            <h3 className="timeline-title">{exp.role}</h3>
            <p className="timeline-company">{exp.company}</p>
            <p className="timeline-desc">{exp.description}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="sub-title">My Skills</h2>
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}