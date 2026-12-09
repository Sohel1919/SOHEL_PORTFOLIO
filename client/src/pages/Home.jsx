import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import About from '../components/About';
import Skills from '../components/Skills';
import Certification from '../components/Certification';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Button from '../components/Button';
import { homePageData } from '../assets/assets';

function Home() {
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    // Simulate API call with setTimeout
    const fetchProjectCount = () => {
      setTimeout(() => {
        // Using dummy data instead of backend API
        setProjectCount(6); // Set to the number of dummy projects
      }, 500);
    };

    fetchProjectCount();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden pt-16 md:pt-0">
      {/* Enhanced Background with Gradient Animation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-90"></div>
        <div 
          className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.4) 0%, transparent 70%)",
          }}
        ></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-24 w-96 h-96 bg-indigo-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-violet-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      
      {/* Content Container */}
      <div className="flex flex-col items-center justify-center min-h-screen relative z-10 text-center px-4 py-12 pb-24 md:pb-12 mt-8 md:mt-0">
        {/* Welcome Badge */}
        <div className="mb-4 md:mb-8">
          <span className="text-[#ddd3d3] font-headingFont text-xs md:text-sm border border-borderColor py-1 px-4 md:py-2 md:px-6 rounded-full inline-flex items-center">
            <span className="h-2 w-2 bg-primaryColor rounded-full mr-2 animate-pulse"></span>
            Hello, viewer! Welcome to my portfolio. 👋
          </span>
        </div>
        
        {/* Name and Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white px-2">
          <span className='text-primaryColor'>I'm </span> Sohel Shaikh
        </h1>
        <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-300 mt-2 md:mt-4 font-headingFont px-2'>
          Java Full Stack Developer 
        </h2>
        
        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mt-4 md:mt-6 max-w-2xl leading-relaxed px-4">
          A passionate Java Full Stack Developer crafting seamless web experiences with modern technologies.
        </p>
        
        {/* Stats Cards */}
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-3 md:gap-4 mt-6 md:mt-8 w-full max-w-2xl px-2">
          <div className="glass-card flex-1 flex flex-col items-center justify-center p-3 md:p-4 rounded-lg border border-borderColor bg-black bg-opacity-20 backdrop-blur-sm">
            <h3 className='text-secondaryColor font-headingFont font-semibold text-xs md:text-sm lg:text-base'>Total Projects</h3>
            <span className='text-xl md:text-2xl lg:text-3xl text-fontColor font-stylishFont mt-1 md:mt-2'>{homePageData.totalProject}+</span>
          </div>
          <div className="glass-card flex-1 flex flex-col items-center justify-center p-3 md:p-4 rounded-lg border border-borderColor bg-black bg-opacity-20 backdrop-blur-sm">
            <h3 className='text-secondaryColor font-headingFont font-semibold text-xs md:text-sm lg:text-base'>Total Certificates</h3>
            <span className='text-xl md:text-2xl lg:text-3xl text-fontColor font-stylishFont mt-1 md:mt-2'>{homePageData.totalCertification}+</span>
          </div>
          <div className="glass-card flex-1 flex flex-col items-center justify-center p-3 md:p-4 rounded-lg border border-borderColor bg-black bg-opacity-20 backdrop-blur-sm">
            <h3 className='text-secondaryColor font-headingFont font-semibold text-xs md:text-sm lg:text-base'>Technologies Mastered</h3>
            <span className='text-xl md:text-2xl lg:text-3xl text-fontColor font-stylishFont mt-1 md:mt-2'>{homePageData.technologiesMastered}+</span>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 md:gap-4 w-full max-w-md px-4">
          <Link to="/projects" className="w-full sm:w-auto flex justify-center">
            <button className="primary-btn text-fontColor px-6 py-2 md:px-8 md:py-3 rounded-md font-medium bg-primaryColor hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto">
              View Projects
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            </button>
          </Link>
          <Link to="/contact" className="w-full sm:w-auto flex justify-center">
            <Button name={"Contact Me"} icon={<i className="ri-contacts-book-2-line btn-icon"></i>} className="btn-secondary border border-borderColor bg-transparent hover:bg-white hover:bg-opacity-10 transition-colors duration-300 w-full sm:w-auto justify-center" />
          </Link>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center">
          <span className="text-xs text-gray-400 mb-2">Scroll down</span>
          <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-borderColor rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primaryColor rounded-full mt-1 md:mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
      <About />
      <Skills />
      <Certification />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}

export default Home;