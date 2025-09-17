import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { recentCertifications as certifications } from '../assets/assets.js';
function Certification() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);


  return (
    <div 
      className="relative w-full min-h-screen py-16 px-4 sm:px-8 flex items-center justify-center"
      style={{
        background:
          "radial-gradient(70% 55% at 50% 50%, rgba(106, 94, 255, 0.4) 0%, rgba(86, 74, 235, 0.3) 18%, rgba(76, 64, 215, 0.25) 34%, rgba(66, 54, 195, 0.2) 50%, rgba(56, 44, 175, 0.15) 66%, rgba(46, 34, 155, 0.1) 80%, rgba(36, 24, 135, 0.05) 92%, rgba(26, 14, 115, 0.03) 97%, rgba(16, 4, 95, 0.01) 100%), " +
          "radial-gradient(160% 130% at 10% 10%, rgba(0,0,0,0) 38%, rgba(16, 4, 95, 0.1) 76%, rgba(26, 14, 115, 0.15) 100%), " +
          "radial-gradient(160% 130% at 90% 90%, rgba(0,0,0,0) 38%, rgba(16, 4, 95, 0.1) 76%, rgba(26, 14, 115, 0.15) 100%), " +
          "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.4) 0%, transparent 70%), " +
          "#000000"
      }}
    >
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-48 h-48 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      
      <div className="relative z-10 max-w-6xl w-full">
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-primaryColor">Certifications</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Recognitions of my dedication to continuous learning and professional development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className={`bg-gray-900 bg-opacity-50 border border-borderColor rounded-xl p-6 transition-all duration-500 ease-out transform hover:scale-105 hover:border-primaryColor hover:shadow-lg hover:shadow-primaryColor/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveCert(index)}
              onMouseLeave={() => setActiveCert(null)}
            >
              <div className="mb-4 flex justify-between items-start">
                <div className="w-12 h-12 rounded-full bg-primaryColor bg-opacity-20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-fontColor" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-sm text-gray-400">{cert.date}</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-gray-400 mb-4">{cert.issuer}</p>
              <p className="text-gray-300 text-sm mb-6">{cert.description}</p>
              
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-primaryColor hover:text-secondaryColor transition-colors duration-300"
              >
                View Certificate
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link to="/certification">
            <button className="group relative px-6 py-3 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
              <span className="relative z-10 flex items-center">
                View All Certifications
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

export default Certification; 