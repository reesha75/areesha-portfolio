import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa'; // FaEnvelope add kiya
import { HiDownload, HiMail } from 'react-icons/hi';
import homeImg from '../assets/home-img.png';

const Home = () => {
  const navigate = useNavigate();

  const socialLinks = {
    instagram: "https://www.instagram.com/reeshiii_?igsh=dTF4eDY2YTI1NXk1",
    email: "mailto:areesha7557@gmail.com", // Direct email link
    linkedin: "https://www.linkedin.com/in/areesha-aftab-61433a373?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 md:px-24 pt-32 pb-10 bg-[#0f1014] text-white overflow-hidden">
      
      {/* Left Side: Content */}
      <div className="flex-1 space-y-8 z-10 animate-fade-in">
        {/* Social Icons (Instagram, Email, Linkedin) */}
        <div className="flex gap-4">
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer" 
             className="p-3 bg-gradient-to-tr from-pink-500 to-yellow-500 rounded-xl hover:scale-110 transition-all shadow-lg hover:shadow-pink-500/20">
            <FaInstagram size={24} />
          </a>
          {/* YouTube ki jagah Email */}
          <a href={socialLinks.email}
             className="p-3 bg-blue-500 rounded-xl hover:scale-110 transition-all shadow-lg hover:shadow-blue-500/20">
            <FaEnvelope size={24} />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" 
             className="p-3 bg-[#0077b5] rounded-xl hover:scale-110 transition-all shadow-lg hover:shadow-blue-700/20">
            <FaLinkedin size={24} />
          </a>
        </div>

        {/* Text Section */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none">
            Hi, I'm <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Areesha Aftab</span>
          </h1>
          <p className="text-gray-400 max-w-lg text-lg leading-relaxed italic border-l-4 border-orange-500 pl-4">
            "I build digital experiences that combine design with clean, efficient code."
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-4">
          <a href="/cv.pdf" download="OualiCode_CV.pdf"
             className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-bold transition-all shadow-orange-500/30 shadow-2xl active:scale-95">
            <HiDownload size={22}/> Download CV
          </a>
          
          <button onClick={() => navigate('/contact')} 
             className="flex items-center gap-2 border-2 border-gray-600 hover:border-orange-500 hover:text-orange-500 px-8 py-4 rounded-full font-bold transition-all bg-transparent active:scale-95">
            <HiMail size={22}/> Contact Me
          </button>
        </div>
      </div>

      {/* Right Side: Better Image Styling */}
      <div className="flex-1 flex justify-center relative mt-12 md:mt-0">
        {/* Animated Glow effect behind image */}
        <div className="absolute w-[300px] h-[300px] bg-orange-500/20 blur-[120px] rounded-full animate-pulse"></div>
        
        {/* Floating Animation Image */}
        <img 
          src={homeImg} 
          alt="OualiCode Avatar" 
          className="relative z-10 w-[450px] md:w-[550px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500 animate-float"
          style={{ background: 'transparent' }} // Ensure no background box
        />
      </div>
    </div>
  );
};

export default Home;