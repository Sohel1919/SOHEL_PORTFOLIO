import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaExternalLinkAlt, FaGithub, FaRegHeart } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiFirebase, SiTailwindcss, SiFramer, SiCss3 } from 'react-icons/si';
import { recentProject as dummyProjects } from '../assets/assets';
const technologyIcons = {
  React: SiReact,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  JavaScript: SiJavascript,
  Firebase: SiFirebase,
  'Tailwind CSS': SiTailwindcss,
  'Framer Motion': SiFramer,
  CSS3: SiCss3,
};


function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [likedProjects, setLikedProjects] = useState({});
  const [hoveredProject, setHoveredProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsVisible(true);
    const storedLikes = localStorage.getItem('projectLikes');
    if (storedLikes) {
      setLikedProjects(JSON.parse(storedLikes));
    }

    // Simulate API call with setTimeout
    const fetchProjects = () => {
      setTimeout(() => {
        setProjects(dummyProjects);
        setLoading(false);
      }, 800); // Simulate network delay
    };

    fetchProjects();
  }, []);

  const toggleLike = (projectId, e) => {
    e.preventDefault();
    e.stopPropagation();
    const newLikedProjects = {
      ...likedProjects,
      [projectId]: !likedProjects[projectId],
    };
    setLikedProjects(newLikedProjects);
    localStorage.setItem('projectLikes', JSON.stringify(newLikedProjects));
  };

  const TechnologyIcon = ({ icon: Icon, name }) => (
    <div className="relative group" aria-label={name}>
      <Icon className="w-6 h-6 text-gray-300 transition-colors duration-300 group-hover:text-primaryColor" />
      <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        {name}
      </span>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-white text-lg animate-pulse">Loading projects...</div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-white text-lg">No projects found.</div>
      </div>
    );
  }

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
        <div className="absolute top-20 right-10 w-48 h-48 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Recent <span className="text-primaryColor">Projects</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills and creativity
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div 
              key={project._id}
              className={`group relative bg-gray-900 bg-opacity-20 backdrop-blur-md border border-borderColor rounded-2xl overflow-hidden transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primaryColor/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(project._id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-70 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-6">
                  {/* Technologies */}
                  <div className="flex justify-between items-start">
                    <div className="flex gap-2 flex-wrap">
                      {project.technologies.map((tech, idx) => {
                        const Icon = technologyIcons[tech];
                        return Icon ? (
                          <div key={idx} className="p-2 bg-black bg-opacity-50 rounded-lg backdrop-blur-sm">
                            <Icon className="w-5 h-5 text-primaryColor" />
                          </div>
                        ) : null;
                      })}
                    </div>
                    
                    {/* Like Button */}
                    <button
                      onClick={(e) => toggleLike(project._id, e)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                        likedProjects[project._id] 
                          ? 'bg-red-500 text-white' 
                          : 'bg-black bg-opacity-50 text-gray-300 hover:bg-red-500 hover:text-white'
                      }`}
                      aria-label="Like project"
                    >
                      {likedProjects[project._id] ? (
                        <FaHeart className="w-5 h-5 transition-all duration-300 heart-beat" />
                      ) : (
                        <FaRegHeart className="w-5 h-5 transition-all duration-300" />
                      )}
                    </button>
                  </div>
                  
                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-white mt-auto">{project.title}</h3>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">{project.description}</p>
                
                {/* Technologies List */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-primaryColor bg-opacity-10 text-fontColor text-xs rounded-full border border-primaryColor border-opacity-20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Project Actions */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <a 
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primaryColor text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 group/link"
                      aria-label="View live project"
                    >
                      <span className="text-sm">Live Demo</span>
                      <FaExternalLinkAlt className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                    </a>
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-800 bg-opacity-50 text-gray-300 rounded-lg hover:bg-opacity-70 hover:text-white transition-all duration-300 transform hover:scale-110"
                      aria-label="View source code"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-primaryColor opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link to="/projects">
            <button className="group relative px-8 py-4 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
              <span className="relative z-10 flex items-center">
                View All Projects
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-primaryColor bg-opacity-10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Projects;