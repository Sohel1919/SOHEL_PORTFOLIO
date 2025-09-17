import React, { useState, useEffect } from 'react';
import Button from './Button.jsx';
import { Download } from '../icons/Download.jsx';
import { Link, useLocation } from 'react-router-dom';
import { Resume } from '../assets/assets.js';
function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Handle download functionality
  const handleDownload = () => {
    // Create a link to your resume PDF
    const link = document.createElement('a');
    link.href = Resume; // Update this path to your actual resume location
    link.download = 'Shaikh Sohel CV.pdf'; // The filename for the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/projects", label: "Projects" },
    { path: "/experience", label: "Experience" },
    { path: "/certification", label: "Certification" },
    { path: "/contact", label: "Contact" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`fixed z-50 w-full h-16 px-4 md:px-8 flex justify-between items-center transition-all duration-300 ${
      isScrolled 
        ? 'border-b border-borderColor bg-black bg-opacity-80 backdrop-blur-lg' 
        : 'border-b border-borderColor backdrop-blur'
    }`}>
      {/* Logo */}
      <Link to="/" className="flex items-center">
        <div className="relative group">
          <div className="text-secondaryColor font-bold font-stylishFont text-3xl [text-shadow:1px_1px_1px_#6A5EFF] transition-all duration-300 group-hover:scale-105">
            S.S
          </div>
          <div className="absolute -inset-2 bg-primaryColor rounded-full opacity-0 group-hover:opacity-10 blur transition-opacity duration-300"></div>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link 
            key={link.path}
            to={link.path}
            className={`relative px-3 py-2 font-medium transition-all duration-300 group ${
              location.pathname === link.path 
                ? 'text-secondaryColor' 
                : 'text-fontColor hover:text-secondaryColor'
            }`}
          >
            {link.label}
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-secondaryColor transition-all duration-300 group-hover:w-full ${
              location.pathname === link.path ? 'w-full' : ''
            }`}></span>
          </Link>
        ))}
      </div>

      {/* Download CV Button - Desktop */}
      <div className="hidden lg:block">
        <Button 
          name={"Download CV"} 
          icon={<Download className="transition-all duration-300 group-hover:translate-x-1" />} 
          className="group"
          onClick={handleDownload}
        />
      </div>

      {/* Mobile/Tablet Menu Button */}
      <button 
        className="lg:hidden flex flex-col justify-center items-center w-10 h-10 relative focus:outline-none"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-fontColor transition-all duration-300 ${isMenuOpen ? 'transform rotate-45 translate-y-1.5' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-fontColor transition-all duration-300 mt-1.5 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-fontColor transition-all duration-300 mt-1.5 ${isMenuOpen ? 'transform -rotate-45 -translate-y-1.5' : ''}`}></span>
      </button>

      {/* Mobile/Tablet Menu */}
      <div className={`fixed top-16 left-0 w-full h-0 bg-black bg-opacity-95 backdrop-blur-lg overflow-hidden transition-all duration-500 lg:hidden ${
        isMenuOpen ? 'h-screen opacity-100' : 'h-0 opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={`text-2xl font-medium transition-all duration-300 transform hover:scale-110 ${
                location.pathname === link.path 
                  ? 'text-secondaryColor' 
                  : 'text-fontColor hover:text-secondaryColor'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          
          {/* Download CV Button - Mobile */}
          <div className="mt-8">
            <Button 
              name={"Download CV"} 
              icon={<Download className="ml-2" />} 
              onClick={handleDownload}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;