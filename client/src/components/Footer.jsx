import React, { useState, useEffect } from 'react';
import { 
  FaHeart, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaGithub, 
  FaLinkedin, 
  FaDiscord,
  FaInstagram,
  FaArrowUp
} from 'react-icons/fa';
import { location } from '../assets/assets';

function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 border-t border-borderColor overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primaryColor rounded-full opacity-5 animate-blob"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondaryColor rounded-full opacity-5 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  <span className="text-primaryColor">S</span>
                  <span className="text-secondaryColor">S</span>
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Full Stack Developer crafting digital experiences with modern technologies and creative solutions.
                </p>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {[
                  { icon: FaGithub, href: "https://github.com/Sohel1919", color: "hover:text-gray-400" },
                  { icon: FaLinkedin, href: "https://www.linkedin.com/in/sohel-shaikh-6704b2317?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BagSgfvVGQxG9IBtlLK%2FzHg%3D%3D", color: "hover:text-blue-400" },
                  { icon: FaDiscord, href: "https://discord.com", color: "hover:text-indigo-400" },
                  { icon: FaInstagram, href: "https://www.instagram.com/shaikh_sohel.js/", color: "hover:text-pink-400" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-gray-800 bg-opacity-50 text-gray-400 rounded-lg transition-all duration-300 transform hover:scale-110 ${social.color} backdrop-blur-sm`}
                    aria-label={`Follow on ${social.icon.name.replace('Fa', '')}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Quick Links
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primaryColor"></span>
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "About", path: "/about" },
                  { name: "Projects", path: "/projects" },
                  { name: "Experience", path: "/experience" },
                  { name: "Contact", path: "/contact" }
                ].map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.path}
                      className="text-gray-400 hover:text-primaryColor transition-all duration-300 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-primaryColor rounded-full opacity-0 group-hover:opacity-100 mr-3 transition-all duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Services
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-secondaryColor"></span>
              </h4>
              <ul className="space-y-3">
                {[
                  "Web Development",
                  "Frontend Design",
                  "React Applications",
                  "Responsive UI/UX",
                  "API Integration"
                ].map((service, index) => (
                  <li key={index} className="text-gray-400 hover:text-secondaryColor transition-all duration-300 flex items-center group">
                    <span className="w-2 h-2 bg-secondaryColor rounded-full opacity-0 group-hover:opacity-100 mr-3 transition-all duration-300"></span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Get In Touch
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primaryColor"></span>
              </h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 text-primaryColor">
                    <FaEnvelope className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:shaikhsohel01919@gmail.com" className="text-white hover:text-primaryColor transition-colors duration-300">
                      shaikhsohel01919@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 text-primaryColor">
                    <FaPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a href="tel:+919699128854" className="text-white hover:text-primaryColor transition-colors duration-300">
                      +91 9699128854
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 text-primaryColor">
                    <FaMapMarkerAlt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">{location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-borderColor">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm flex items-center">
                © {currentYear} Made with 
                <FaHeart className="text-red-500 mx-2 animate-pulse" /> 
                by Sohel Shaikh
              </p>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-primaryColor transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-primaryColor transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3  bg-primaryColor text-white rounded-full shadow-lg transition-all duration-500 transform hover:scale-110 z-[1000] ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>

      {/* Floating elements */}
      <div className="absolute bottom-10 left-10 w-4 h-4 bg-primaryColor rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute bottom-20 right-20 w-3 h-3 bg-secondaryColor rounded-full opacity-30 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
    </footer>
  );
}

export default Footer;