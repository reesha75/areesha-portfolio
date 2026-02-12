import React from 'react';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  // Social links ka data array banaya hai taake link handle karna asaan ho
  const socialLinks = [
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/areesha-aftab-61433a373?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    { icon: <FaInstagram />, url: 'https://www.instagram.com/reeshiii_?igsh=dTF4eDY2YTI1NXk1', label: 'Instagram' },
    { icon: <FaGithub />, url: 'https://github.com/reesha75', label: 'GitHub' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1014] text-black dark:text-white pt-32 pb-20 px-6 md:px-24 transition-colors duration-500">
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center md:text-left"> {/* Margin 16 se 10 kar di takay box upar nazar aaye */}
          <h4 className="text-orange-500 font-mono tracking-[0.3em] uppercase text-sm mb-2">Get in touch</h4>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-700">Talk.</span>
          </h1>
        </div>

        {/* Form aur Info ka container - Yahan 'items-start' box ko upar rakhega */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Information */}
          <div className="space-y-8 mt-4"> {/* Thoda spacing adjust kiya */}
            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed max-w-md">
              Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to new opportunities!
            </p>

            <div className="space-y-6">
              {/* Email Box */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-gray-100 dark:bg-[#16171d] flex items-center justify-center rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-lg">
                  <HiMail size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</h4>
                  <p className="text-lg font-semibold">areesha7557@gmail.com</p>
                </div>
              </div>

              {/* Location Box */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-gray-100 dark:bg-[#16171d] flex items-center justify-center rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-lg">
                  <HiLocationMarker size={28} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Location</h4>
                  <p className="text-lg font-semibold">Rawalpindi, Punjab, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Social Links Updated */}
            <div className="pt-6">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((item, index) => (
                  <a 
                    key={index} 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-gray-100 dark:bg-[#16171d] border border-gray-200 dark:border-white/5 flex items-center justify-center rounded-full text-lg hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 shadow-md"
                    title={item.label}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form (Box thoda upar move kiya via negative margin on large screens) */}
          <div className="bg-gray-50 dark:bg-[#16171d] p-8 md:p-12 rounded-[3rem] border border-gray-200 dark:border-white/5 shadow-2xl relative overflow-hidden md:-mt-10 lg:-mt-20">
            {/* Background Glow inside form */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full"></div>

            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Name</label>
                  <input type="text" placeholder="Your Name" className="w-full bg-white dark:bg-[#0f1014] border border-gray-200 dark:border-white/5 p-4 rounded-2xl focus:outline-none focus:border-orange-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Email</label>
                  <input type="email" placeholder="email@example.com" className="w-full bg-white dark:bg-[#0f1014] border border-gray-200 dark:border-white/5 p-4 rounded-2xl focus:outline-none focus:border-orange-500 transition-all shadow-inner" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Message</label>
                <textarea rows="4" placeholder="Tell me about your project..." className="w-full bg-white dark:bg-[#0f1014] border border-gray-200 dark:border-white/5 p-4 rounded-2xl focus:outline-none focus:border-orange-500 transition-all shadow-inner"></textarea>
              </div>

              <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-orange-500/20 active:scale-95 transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;