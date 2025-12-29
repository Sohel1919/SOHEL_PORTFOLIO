import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaGraduationCap, FaArrowRight } from 'react-icons/fa';

function Experience() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const experiences = [
    {
      id: 1,
      role: "MERN Developer Intern",
      company: "PSK Technologies Pvt. Ltd.",
      period: "July 2025 - Sept 2025",
      type: "work",
      icon: <FaBriefcase className="w-4 h-4" />
    },
    {
      id: 2,
      role: "Computer Science Student",
      company: "TGPCET, Nagpur",
      period: "2022 - Present",
      type: "education",
      icon: <FaGraduationCap className="w-4 h-4" />
    }
  ];

  return (
    <div className="relative py-16 px-4 sm:px-8">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 50%, rgba(106, 94, 255, 0.2) 0%, rgba(86, 74, 235, 0.15) 18%, rgba(76, 64, 215, 0.1) 34%, rgba(66, 54, 195, 0.08) 50%, rgba(56, 44, 175, 0.06) 66%, rgba(46, 34, 155, 0.04) 80%, rgba(36, 24, 135, 0.02) 92%, rgba(26, 14, 115, 0.01) 97%, rgba(16, 4, 95, 0.005) 100%), " +
            "#000000"
        }}
      />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-primaryColor">Journey</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A brief overview of my professional path and education
          </p>
        </div>

        {/* Road Timeline */}
        <div className={`relative mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Road Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-2 h-full bg-gradient-to-b from-primaryColor to-secondaryColor rounded-full"></div>
          
          {/* Road Dots */}
          {experiences.map((exp, index) => (
            <div 
              key={exp.id}
              className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white z-10 ${
                exp.type === "work" ? "bg-secondaryColor" : "bg-primaryColor"
              }`}
              style={{ top: `${(index * 33) + 10}%` }}
            >
              <div className={`absolute inset-0 rounded-full ${
                exp.type === "work" ? "bg-secondaryColor animate-pulse" : "bg-primaryColor animate-pulse"
              } opacity-75`}></div>
            </div>
          ))}
          
          {/* Experience Cards */}
          <div className="space-y-8 relative z-20">
            {experiences.map((exp, index) => (
              <div 
                key={exp.id}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : index % 2 === 0 ? 'opacity-0 -translate-x-10' : 'opacity-0 translate-x-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                  <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md border border-borderColor rounded-2xl p-6 hover-lift">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2 rounded-lg ${exp.type === "work" ? "bg-secondaryColor bg-opacity-20 text-black" : "bg-primaryColor bg-opacity-20 text-fontColor"}`}>
                        {exp.icon}
                      </div>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${exp.type === "work" ? 'bg-secondaryColor bg-opacity-20 text-black' : 'bg-primaryColor bg-opacity-20 text-fontColor'}`}>
                        {exp.type === "work" ? "Work" : "Education"}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                    <p className="text-primaryColor font-medium mb-2">{exp.company}</p>
                    <p className="text-gray-400 text-sm">{exp.period}</p>
                  </div>
                </div>
                
                {/* Connector on mobile */}
                <div className="md:hidden w-8 h-0.5 bg-primaryColor bg-opacity-50"></div>
                
                {/* Empty space for alignment */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* See Journey Button */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link to="/experience">
            <button className="group relative px-8 py-4 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
              <span className="relative z-10 flex items-center justify-center">
                See My Full Journey
                <FaArrowRight className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="absolute inset-0 bg-primaryColor bg-opacity-10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              
              {/* Animated dots along the border */}
              <span className="absolute -top-1 -left-1 w-2 h-2 bg-primaryColor rounded-full animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondaryColor rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></span>
              <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-primaryColor rounded-full animate-ping" style={{ animationDelay: '1s' }}></span>
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-secondaryColor rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Experience;