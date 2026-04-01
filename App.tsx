import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import TechTrain from './components/TechTrain.tsx';
import About from './components/About.tsx';
import Projects from './components/Projects.tsx';
import Contact from './components/Contact.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-brand-text selection:bg-brand-navy selection:text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <TechTrain />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default App;