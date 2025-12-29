import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiHtml5, SiCss3, SiGit, SiMysql } from 'react-icons/si';
import { homePageData } from '../assets/assets.js';
import { DiJava } from 'react-icons/di'; // Using DiJava instead of SiJava

function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const experiences = [
    {
      id: 1,
      role: "MERN Developer Intern",
      company: "PSK Technologies Pvt. Ltd.",
      period: "July 2025 - Sept 2025",
      location: "Office - Nagpur, India",
      description: "Developed responsive web applications using React.js and implemented production grade Backend using Node.js and Express.js. Collaborated with the developer team to create RESTful APIs.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Git" , "Node.js", "MongoDB", "Express.js", "Rest API" , "Razorpay"],
      icons: [SiReact, SiJavascript, SiCss3, SiGit, SiNodedotjs, SiMongodb,],
      link: "#",
      type: "work",
      highlights: [
        "Developed and deployed a full-stack web application",
        "Implemented user authentication and authorization with email verification",
        "Integrated Razorpay payment gateway for secure transactions",
      ]
    },
    {
      id: 2,
      role: "Computer Science Student",
      company: "Tulsiramji Gaikwad Patil College of Engineering",
      period: "2022 - Present",
      location: "Nagpur, India",
      description: "Pursuing B.Tech in Computer Science & Engineering. Learning advanced programming concepts, algorithms, data structures, and software development methodologies.",
      technologies: ["Java", "Data Structures", "Algorithms", "DBMS"],
      icons: [DiJava, SiMysql], 
      link: "#",
      type: "education",
      highlights: [
        "Maintained 8+ CGPA",
        "Participated in coding competitions",
        "Completed relevant coursework"
      ]
    }
  ];

  const filteredExperiences = activeCategory === 'all' 
    ? experiences 
    : experiences.filter(exp => exp.type === activeCategory);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-8">
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 50%, rgba(106, 94, 255, 0.4) 0%, rgba(86, 74, 235, 0.3) 18%, rgba(76, 64, 215, 0.25) 34%, rgba(66, 54, 195, 0.2) 50%, rgba(56, 44, 175, 0.15) 66%, rgba(46, 34, 155, 0.1) 80%, rgba(36, 24, 135, 0.05) 92%, rgba(26, 14, 115, 0.03) 97%, rgba(16, 4, 95, 0.01) 100%), " +
            "radial-gradient(160% 130% at 10% 10%, rgba(0,0,0,0) 38%, rgba(16, 4, 95, 0.1) 76%, rgba(26, 14, 115, 0.15) 100%), " +
            "radial-gradient(160% 130% at 90% 90%, rgba(0,0,0,0) 38%, rgba(16, 4, 95, 0.1) 76%, rgba(26, 14, 115, 0.15) 100%), " +
            "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.4) 0%, transparent 70%), " +
            "#000000"
        }}
      >
        <div className="absolute top-20 left-10 w-48 h-48 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-primaryColor">Journey</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A timeline of my professional experience and educational background
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex justify-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-xl p-1 border border-borderColor">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === 'all' 
                  ? 'bg-primaryColor text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveCategory('work')}
              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === 'work' 
                  ? 'bg-secondaryColor text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Work
            </button>
            <button
              onClick={() => setActiveCategory('education')}
              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === 'education' 
                  ? 'bg-primaryColor text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredExperiences.map((exp, index) => (
            <div 
              key={exp.id}
              className={`group relative bg-gray-900 bg-opacity-20 backdrop-blur-md border border-borderColor rounded-2xl overflow-hidden transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-2xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${exp.type === "work" ? "hover:shadow-secondaryColor/10" : "hover:shadow-primaryColor/10"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Header with icon */}
              <div className={`p-6 border-b border-borderColor ${
                exp.type === "work" 
                  ? "bg-secondaryColor bg-opacity-10" 
                  : "bg-primaryColor bg-opacity-10"
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    exp.type === "work" 
                      ? "bg-gray-900 bg-opacity-20 text-primaryColor" 
                      : "bg-gray-900 bg-opacity-20 text-secondaryColor"
                  }`}>
                    <FaBriefcase className="w-6 h-6" />
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    exp.type === "work" 
                      ? 'bg-gray-900 bg-opacity-20 text-primaryColor' 
                      : 'bg-gray-900 bg-opacity-20  text-secondaryColor'
                  }`}>
                    {exp.type === "work" ? "Work" : "Education"}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-black mb-2">{exp.role}</h3>
                <h4 className="text-lg text-gray-900 font-medium">{exp.company}</h4>
              </div>
              
              {/* Content */}
              <div className="p-6">
                {/* Period and Location */}
                <div className="flex flex-col gap-3 mb-6 text-sm text-gray-400">
                  <div className="flex items-center">
                    <FaCalendarAlt className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{exp.location}</span>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">{exp.description}</p>
                
                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Key Highlights</h4>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0 ${
                          exp.type === "work" ? "bg-secondaryColor" : "bg-primaryColor"
                        }`}></div>
                        <span className="text-gray-300 text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-primaryColor bg-opacity-10 text-fontColor text-xs rounded-full border border-primaryColor border-opacity-20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Technology Icons */}
                {exp.icons.length > 0 && (
                  <div className="flex gap-3 mb-6">
                    {exp.icons.map((Icon, idx) => (
                      <div key={idx} className="p-2 bg-black bg-opacity-50 rounded-lg backdrop-blur-sm">
                        <Icon className="w-5 h-5 text-primaryColor" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Fixed Hover Glow Effect - Using pseudo-element instead */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                style={{
                  background: exp.type === "work" 
                    ? "radial-gradient(circle at center, rgba(251, 191, 36, 0.05) 0%, transparent 70%)" 
                    : "radial-gradient(circle at center, rgba(106, 94, 255, 0.05) 0%, transparent 70%)"
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-2xl p-6 text-center border border-borderColor">
            <div className="text-3xl font-bold text-secondaryColor mb-2">{homePageData.yearsOfExperience}+</div>
            <div className="text-sm text-gray-300">Months Experience</div>
          </div>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-2xl p-6 text-center border border-borderColor">
            <div className="text-3xl font-bold text-primaryColor mb-2">{homePageData.totalProject}+</div>
            <div className="text-sm text-gray-300">Projects Completed</div>
          </div>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-2xl p-6 text-center border border-borderColor">
            <div className="text-3xl font-bold text-secondaryColor mb-2">{homePageData.hoursOfCoding}+</div>
            <div className="text-sm text-gray-300">Hours of Coding</div>
          </div>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-2xl p-6 text-center border border-borderColor">
            <div className="text-3xl font-bold text-primaryColor mb-2">{homePageData.technologiesMastered}+</div>
            <div className="text-sm text-gray-300">Technologies Mastered</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md rounded-2xl p-8 border border-borderColor mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Interested in working together?</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
            <Link to="/contact">
              <button className="group relative px-8 py-3 bg-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-indigo-700">
                <span className="relative z-10">Get In Touch</span>
                <span className="absolute inset-0 bg-white opacity-10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </button>
            </Link>
          </div>
          
          <Link to="/">
            <button className="group relative px-6 py-3 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
              <span className="relative z-10 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Home
              </span>
              <span className="absolute inset-0 bg-primaryColor bg-opacity-10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Experience;