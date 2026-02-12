import React from 'react';
import { HiExternalLink, HiCode } from 'react-icons/hi';

const Projects = () => {
  const projects = [
    {
      title: "UI-design Project",
      description: "A modern and minimalist Customer Segmentation UI built with ReactJS, featuring a clean card-based layout for a digital banking platform's target audience.",
      tags: ["React", "TailwindCSS"],
      link: "https://ui-project-eosin.vercel.app/",
      github: "https://github.com/reesha75/ui-project",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000"
    },      
    {
      title: "Notes App",
      description: "A sleek, dark-themed productivity tool designed for seamless note management and real-time CRUD operations.",
      tags: ["ReactJs", "TailwindCss"],
      link: "https://react-notes-app-sigma-ten.vercel.app/",
      github: "https://github.com/reesha75/react-notes-app",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "React Cards Project",
      description: "A modern, card-based Job Board UI featuring a clean layout for browsing career opportunities across top tech companies.",
      tags: ["React", "TailwindCSS"],
      link: "https://react-cards-project-okfd.vercel.app/",
      github: "https://github.com/reesha75/react-cards-project",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1014] text-black dark:text-white pt-32 pb-20 px-6 md:px-24 transition-colors duration-500">
      
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-700">Projects</span>
        </h1>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          /* Card Background: gray-100 (light) aur #16171d (dark) */
          <div key={index} className="group relative bg-gray-100 dark:bg-[#16171d] rounded-[2.5rem] overflow-hidden border border-gray-200 dark:border-white/5 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(234,88,12,0.2)] dark:hover:shadow-[0_30px_60px_-15px_rgba(234,88,12,0.4)]">
            
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay Gradient: dark mode mein dark rahega, light mode mein subtle black tone */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 dark:from-[#16171d] to-transparent opacity-60"></div>
            </div>

            {/* Content Section */}
            <div className="p-8 space-y-4">
              <div className="flex gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 px-3 py-1 rounded-full border border-orange-500/10">
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-black dark:text-white">{project.title}</h3>
              
              {/* Description: gray-600 for light, gray-400 for dark */}
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20">
                  <HiExternalLink size={18}/> Live Demo
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-gray-400 dark:border-gray-700 text-black dark:text-gray-300 px-5 py-2 rounded-xl text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
                  <HiCode size={18}/> Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;