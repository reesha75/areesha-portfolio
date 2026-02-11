import React from 'react';
import { useNavigate } from 'react-router-dom';
import aboutImg from '../assets/about-img.png'; 

const About = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Education', value: '5+' },
    { label: 'Experience', value: '1+' },
    { label: 'Projects', value: '10+' },
  ];

  return (
    /* Theme logic: White in light, Dark blue-black in dark mode */
    <div className="min-h-screen bg-white dark:bg-[#08090a] text-black dark:text-white pt-20 md:pt-0 flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-16 overflow-hidden transition-colors duration-500">
      
      {/* Left Section: Aesthetic Star Glow & Image */}
      <div className="flex-1 relative flex justify-center items-center group">
        {/* Soft Background Glows */}
        <div className="absolute w-[300px] h-[300px] bg-orange-600/20 blur-[120px] rounded-full animate-pulse"></div>
        
        {/* The Star/Diamond Geometric Frame - Borders adjusted for light mode */}
        <div className="absolute w-64 h-64 md:w-80 md:h-80 border border-black/10 dark:border-white/10 rotate-45 rounded-[3rem] backdrop-blur-3xl bg-gray-200/5 dark:bg-white/5 shadow-2xl transition-transform duration-700 group-hover:rotate-[135deg]"></div>
        <div className="absolute w-64 h-64 md:w-80 md:h-80 border border-orange-500/20 rotate-[30deg] rounded-[3rem]"></div>

        {/* Character Image */}
        <img 
          src={aboutImg} 
          alt="About Me" 
          className="relative z-10 w-[260px] md:w-[380px] drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Right Section: Content */}
      <div className="flex-1 space-y-10 z-20 text-center md:text-left">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
            About <span className="text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-orange-700">Me</span>
          </h1>
        </div>

        {/* Text color: gray-700 for light, gray-400 for dark */}
        <p className="text-gray-700 dark:text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl font-light">
          I am a <span className="text-orange-600 dark:text-white font-medium">Web Developer</span> and Designer. 
          I specialize in building immersive experiences where code meets creativity. 
          Let's turn your vision into a high-performance reality.
        </p>

        {/* Premium Stats Grid */}
        <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12">
          {stats.map((item, index) => (
            <div key={index} className="relative">
              {/* Stat Value: black in light, white in dark */}
              <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-1">{item.value}</h2>
              <p className="text-orange-500 text-xs uppercase tracking-widest font-bold">{item.label}</p>
              <div className="absolute -bottom-2 left-0 w-8 h-[2px] bg-orange-500/50"></div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="pt-6">
          <button 
            onClick={() => navigate('/skills')}
            className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-orange-600 rounded-full hover:bg-orange-700 focus:outline-none shadow-[0_10px_40px_rgba(234,88,12,0.3)] active:scale-95"
          >
            Explore My Skills
            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-2">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;