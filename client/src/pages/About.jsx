import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profileImage, location } from '../assets/assets';


function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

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
        {/* Animated background elements */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-primaryColor">Me</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Get to know more about my background, education, and passion for technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <div className={`flex justify-center lg:justify-end transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-primaryColor to-purple-800 rounded-full flex items-center justify-center p-1">
                <div className="w-full h-full bg-gray-800 rounded-full overflow-hidden border-4 border-borderColor">
                  <img 
                    src={profileImage} 
                    alt="Sohel Shaikh"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-secondaryColor opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 rounded-full bg-primaryColor opacity-40 animate-ping"></div>
            </div>
          </div>

          {/* Personal Details */}
          <div className={`transition-all duration-700 ease-out delay-150 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl font-bold text-white mb-6">
              Personal <span className="text-primaryColor">Details</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center p-4 bg-gray-900 bg-opacity-50 rounded-lg border border-borderColor">
                <div className="mr-4 text-secondaryColor bg-primaryColor bg-opacity-20 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-medium">{location}</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gray-900 bg-opacity-50 rounded-lg border border-borderColor">
                <div className="mr-4 text-secondaryColor bg-primaryColor bg-opacity-20 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Birthday</p>
                  <p className="text-white font-medium">October 7, 2005</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gray-900 bg-opacity-50 rounded-lg border border-borderColor">
                <div className="mr-4 text-secondaryColor bg-primaryColor bg-opacity-20 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Gender</p>
                  <p className="text-white font-medium">Male</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-gray-900 bg-opacity-50 rounded-lg border border-borderColor">
                <div className="mr-4 text-secondaryColor bg-primaryColor bg-opacity-20 p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Education</p>
                  <p className="text-white font-medium">B.Tech CSE</p>
                </div>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <span className="w-6 h-0.5 bg-primaryColor mr-2"></span>
                About Me
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I am a passionate Computer Science & Engineering graduate with a strong foundation in software development and web technologies. Having completed my B.Tech (2022–2026) from Tulsiramji Gaikwad Patil College of Engineering & Technology, Nagpur, I enjoy building scalable applications, solving real-world problems, and continuously learning new technologies to enhance my technical skills.
              </p>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className={`mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Education <span className="text-primaryColor">Timeline</span>
          </h2>
          
          <div className="relative">
            {/* Timeline line - Fixed z-index and positioning */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primaryColor bg-opacity-30 z-0 md:z-auto"></div>
            
            <div className="space-y-12 relative z-10">
              {/* Graduation */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="flex-1 order-2 md:order-1 md:pr-8">
                  <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-2">B.Tech (Computer Science & Engineering)</h3>
                    <p className="text-primaryColor mb-2">Tulsiramji Gaikwad Patil College of Engineering & Technology,Nagpur</p>
                    <p className="text-gray-400">CGPA : 8.18 in 2026</p>
                  </div>
                </div>
                <div className="flex-shrink-0 order-1 md:order-2 w-6 h-6 rounded-full bg-primaryColor border-4 border-white shadow-lg z-10 mx-auto md:mx-0 mb-4 md:mb-0"></div>
                <div className="flex-1 order-3 md:pl-8"></div>
              </div>
              
              {/* Class XII */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="flex-1 order-3 md:pl-8">
                  <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-2">Class XII (HSC)</h3>
                    <p className="text-primaryColor mb-2">Maharashtra Board</p>
                    <p className="text-gray-400">77% in 2022</p>
                  </div>
                </div>
                <div className="flex-shrink-0 order-1 w-6 h-6 rounded-full bg-primaryColor border-4 border-white shadow-lg z-10 mx-auto md:mx-0 mb-4 md:mb-0"></div>
                <div className="flex-1 order-2 md:pr-8"></div>
              </div>
              
              {/* Class X */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="flex-1 order-2 md:order-1 md:pr-8">
                  <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-2">Class X (SSC)</h3>
                    <p className="text-primaryColor mb-2">Maharashtra Board</p>
                    <p className="text-gray-400">82.6% in 2020</p>
                  </div>
                </div>
                <div className="flex-shrink-0 order-1 md:order-2 w-6 h-6 rounded-full bg-primaryColor border-4 border-white shadow-lg z-10 mx-auto md:mx-0 mb-4 md:mb-0"></div>
                <div className="flex-1 order-3 md:pl-8"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className={`mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="text-primaryColor">Languages</span> I Speak
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-xl p-6 text-center transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10 hover:border-primaryColor">
              <div className="w-16 h-16 mx-auto mb-4 bg-primaryColor bg-opacity-20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fontColor" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">English</h3>
              <p className="text-gray-400">Fluent</p>
            </div>
            
            <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-xl p-6 text-center transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10 hover:border-primaryColor">
              <div className="w-16 h-16 mx-auto mb-4 bg-primaryColor bg-opacity-20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fontColor" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Hindi</h3>
              <p className="text-gray-400">Native</p>
            </div>
            
            <div className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-xl p-6 text-center transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10 hover:border-primaryColor">
              <div className="w-16 h-16 mx-auto mb-4 bg-primaryColor bg-opacity-20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-fontColor" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Marathi</h3>
              <p className="text-gray-400">Native</p>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className={`text-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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

export default About;