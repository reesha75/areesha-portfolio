import React from 'react';
import { 
  SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss3, 
  SiPython, SiBootstrap, SiMysql, SiOpenai 
} from 'react-icons/si';
import { FaPaintBrush, FaRobot, FaFileExcel, FaFileWord, FaFilePowerpoint } from 'react-icons/fa'; 

const Skills = () => {
  const skillList = [
    { name: 'React JS', icon: <SiReact className="text-[#61DAFB]" />, level: '80%' },
    { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E]" />, level: '60%' },
    { name: 'HTML5', icon: <SiHtml5 className="text-[#E34F26]" />, level: '98%' },
    { name: 'CSS3', icon: <SiCss3 className="text-[#1572B6]" />, level: '99%' },
    { name: 'Tailwind', icon: <SiTailwindcss className="text-[#06B6D4]" />, level: '95%' },
    { name: 'Bootstrap', icon: <SiBootstrap className="text-[#7952B3]" />, level: '95%' },
    { name: 'Python', icon: <SiPython className="text-[#3776AB]" />, level: '60%' },
    { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" />, level: '60%' },
    { name: 'Excel', icon: <FaFileExcel className="text-[#1D6F42]" />, level: '89%' },
    { name: 'PowerPoint', icon: <FaFilePowerpoint className="text-[#B7472A]" />, level: '88%' },
    { name: 'Word', icon: <FaFileWord className="text-[#2B579A]" />, level: '90%' },
    { name: 'Graphic Design', icon: <FaPaintBrush className="text-[#EC4899]" />, level: '70%' },
    { name: 'Generative AI', icon: <SiOpenai className="text-[#10a37f]" />, level: '85%' },
    { name: 'Prompt Eng.', icon: <FaRobot className="text-[#6366F1]" />, level: '90%' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1014] text-black dark:text-white pt-32 pb-20 px-6 md:px-24 transition-colors duration-500">
      
      <div className="text-center mb-16">
        <h4 className="text-orange-500 font-mono tracking-widest uppercase text-sm">Expertise</h4>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mt-2">
          My <span className="text-orange-500">Skills</span>
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skillList.map((skill, index) => (
          <div 
            key={index}
            /* Light mode mein bg-gray-100 aur dark mein #16171d */
            className="group bg-gray-100 dark:bg-[#16171d] border border-gray-200 dark:border-white/5 p-6 rounded-3xl flex flex-col items-center shadow-md dark:shadow-2xl transition-all duration-300 relative hover:border-orange-500/50 hover:-translate-y-2"
          >
            {/* Icon */}
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
            </div>
            
            {/* Name - text color auto handle ho jayega parent div se */}
            <h3 className="text-sm font-bold text-center mb-4">{skill.name}</h3>
            
            {/* Percentage Badge */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300">
              <span className="text-[10px] bg-orange-500 text-white px-2 py-1 rounded-md font-bold shadow-lg">
                {skill.level}
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full bg-gray-300 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden mt-auto">
              <div 
                className="bg-orange-500 h-full rounded-full transition-all duration-700" 
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;