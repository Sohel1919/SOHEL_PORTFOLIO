import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaExternalLinkAlt, FaGithub, FaRegHeart, FaSearch, FaFilter } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiFirebase, SiTailwindcss, SiFramer, SiCss3 } from 'react-icons/si';
import { toast, Toaster } from 'react-hot-toast';
import Loader from '../components/Loader.jsx'; 
import { allProjects as dummyProjects } from '../assets/assets.js';
// Mapping technology strings to their corresponding icon components
const technologyIcons = {
  "React": SiReact,
  "Node.js": SiNodedotjs,
  "MongoDB": SiMongodb,
  "JavaScript": SiJavascript,
  "Firebase": SiFirebase,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "CSS3": SiCss3,
};

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [likedProjects, setLikedProjects] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    
    // Simulate API call with a 1.5 second delay
    setTimeout(() => {
      setProjects(dummyProjects);
      toast.success("Projects loaded successfully! 🚀");
      setLoading(false);
    }, 2500);
  }, []);

  useEffect(() => {
    setIsVisible(true);
    const storedLikes = localStorage.getItem('projectLikes');
    if (storedLikes) {
      setLikedProjects(JSON.parse(storedLikes));
    }
    fetchProjects();
  }, [fetchProjects]);

  const toggleLike = (projectId, e) => {
    e.preventDefault();
    e.stopPropagation();
    const newLikedProjects = {
      ...likedProjects,
      [projectId]: !likedProjects[projectId]
    };
    setLikedProjects(newLikedProjects);
    localStorage.setItem('projectLikes', JSON.stringify(newLikedProjects));
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesDifficulty = difficultyFilter === 'all' || project.difficulty === difficultyFilter;
    
    return matchesSearch && matchesDifficulty;
  });

  const TechnologyIcon = ({ icon: Icon, name }) => {
    if (!Icon) return null;
    return (
      <div className="relative group" aria-label={name}>
        <Icon className="w-6 h-6 text-gray-300 transition-colors duration-300 group-hover:text-primaryColor" />
        <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          {name}
        </span>
      </div>
    );
  };

  const DifficultyBadge = ({ difficulty }) => {
    const difficultyConfig = {
      easy: { color: 'bg-green-500 text-green-100', text: 'Easy' },
      medium: { color: 'bg-yellow-500 text-yellow-100', text: 'Medium' },
      hard: { color: 'bg-red-500 text-red-100', text: 'Hard' }
    };
    
    const config = difficultyConfig[difficulty] || difficultyConfig.easy;
    
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${config.color}`}>
        {config.text}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-8">
        <Loader />
      </div>
    );
  }

  const hasProjects = projects.length > 0;
  const hasFilteredResults = filteredProjects.length > 0;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-8">
      <Toaster />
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
        <div className={`text-center mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            All <span className="text-primaryColor">Projects</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore my complete portfolio of projects, filtered by technology and difficulty level
          </p>
        </div>

        {/* Search and Filter Section */}
        {hasProjects && (
          <div className={`mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`} style={{ transitionDelay: '100ms' }}>
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-6 bg-gray-900 bg-opacity-20 backdrop-blur-md border border-borderColor rounded-2xl">
              <div className="relative w-full md:w-1/2">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search projects by title, description or technology..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primaryColor focus:border-transparent transition-all duration-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-gray-300 hover:text-white transition-all duration-300"
                >
                  <FaFilter className="w-4 h-4" />
                  <span>Filter</span>
                </button>
                
                {(searchQuery || difficultyFilter !== 'all') ? (
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setDifficultyFilter('all');
                    }}
                    className="px-4 py-3 bg-primaryColor bg-opacity-20 border border-primaryColor border-opacity-30 rounded-lg text-fontColor hover:bg-opacity-30 transition-all duration-300"
                  >
                    Clear Filters
                  </button>
                ) : null}
              </div>
            </div>
            
            {/* Filter Options */}
            {showFilters && (
              <div className="mt-4 p-6 bg-gray-900 bg-opacity-20 backdrop-blur-md border border-borderColor rounded-2xl animate-fadeIn">
                <h3 className="text-lg font-semibold text-white mb-4">Difficulty Level</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setDifficultyFilter('all')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      difficultyFilter === 'all' 
                        ? 'bg-primaryColor text-white' 
                        : 'bg-gray-800 bg-opacity-50 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    All Levels
                  </button>
                  <button
                    onClick={() => setDifficultyFilter('easy')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      difficultyFilter === 'easy' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-800 bg-opacity-50 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Easy
                  </button>
                  <button
                    onClick={() => setDifficultyFilter('medium')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      difficultyFilter === 'medium' 
                        ? 'bg-yellow-500 text-white' 
                        : 'bg-gray-800 bg-opacity-50 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => setDifficultyFilter('hard')}
                    className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      difficultyFilter === 'hard' 
                        ? 'bg-red-500 text-white' 
                        : 'bg-gray-800 bg-opacity-50 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Hard
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Results Count */}
        {hasProjects && (
          <div className={`mb-6 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <p className="text-gray-400">
              Showing {filteredProjects.length} of {projects.length} projects
              {(searchQuery || difficultyFilter !== 'all') && (
                <span> 
                  {searchQuery && (
                    <span> for "<span className="text-primaryColor">{searchQuery}</span>"</span>
                  )}
                  {difficultyFilter !== 'all' && (
                    <span> with <span className="text-primaryColor">{difficultyFilter}</span> difficulty</span>
                  )}
                </span>
              )}
            </p>
          </div>
        )}

        {/* Projects Grid */}
        {hasFilteredResults ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredProjects.map((project, index) => (
              <div 
                key={project._id}
                className={`group relative bg-gray-900 bg-opacity-20 backdrop-blur-md border border-borderColor rounded-2xl overflow-hidden transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primaryColor/10 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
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
                    {/* Technologies and Difficulty */}
                    <div className="flex justify-between items-start">
                      <div className="flex gap-2 flex-wrap">
                        {project.technologies.map((tech, idx) => {
                          const IconComponent = technologyIcons[tech];
                          return IconComponent ? (
                            <div key={idx} className="p-2 bg-black bg-opacity-50 rounded-lg backdrop-blur-sm">
                              <IconComponent className="w-5 h-5 text-primaryColor" />
                            </div>
                          ) : null;
                        })}
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        {/* Difficulty Badge */}
                        <DifficultyBadge difficulty={project.difficulty} />
                        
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
                    
                    <div className="flex items-center text-gray-400">
                      <FaHeart className={`w-4 h-4 mr-1 ${likedProjects[project._id] ? 'text-red-500' : ''}`} />
                      <span className="text-sm">
                        {likedProjects[project._id] ? 1 : 0}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-primaryColor opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        ) : (
          /* No Results Message */
          <div className={`text-center py-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <div className="text-gray-400 mb-4">
              <FaSearch className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {hasProjects ? "No projects found" : "No projects to display"}
              </h3>
              <p>{hasProjects ? "Try adjusting your search or filter criteria" : "There are no projects available yet."}</p>
            </div>
            {hasProjects && (
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setDifficultyFilter('all');
                }}
                className="px-6 py-2 bg-primaryColor bg-opacity-20 border border-primaryColor border-opacity-30 rounded-lg text-primaryColor hover:bg-opacity-30 transition-all duration-300"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Projects;