import React, { useState } from 'react';
import './App.css';
import Sidebar from './Components/Sidebar';
import Navbar from './Components/Navbar';
import About from './Components/About';
import Resume from './Components/Resume';
import Portfolio from './Components/Portfolio';
import Blog from './Components/Blog';
import Contact from './Components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');

  const renderSection = () => {
    switch(activeSection) {
      case 'about':
        return <About />;
      case 'resume':
        return <Resume />;
      case 'portfolio':
        return <Portfolio />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <div className="content">
          {renderSection()}
        </div>
      </main>
    </div>
  );
}