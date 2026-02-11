import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  // Shuru mein dark mode on rakha hai
  const [darkMode, setDarkMode] = useState(true);

  // Jab bhi darkMode state change hogi, HTML class update hogi
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      {/* Yeh div pure project ka background handle karegi */}
      <div className="min-h-screen bg-white dark:bg-[#1c2d6e] text-black dark:text-white">
        
        {/* Navbar ko state aur function dono bhej rahe hain */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
      </div>
    </Router>
  );
}

export default App;