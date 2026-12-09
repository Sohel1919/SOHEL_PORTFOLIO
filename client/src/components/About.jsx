import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { profileImage, location } from "../assets/assets.js";
function About() {
  const [isVisible, setIsVisible] = useState(false);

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
          "#000000",
      }}
    >
      {/* Animated background elements */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Profile Image Section */}
        <div
          className={`flex justify-center lg:justify-end transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-primaryColor to-purple-800 rounded-full flex items-center justify-center p-1">
              <div className="w-full h-full bg-gray-800 rounded-full overflow-hidden border-4 border-borderColor">
                {/* Replace with your actual image */}
                <img
                  src={profileImage}
                  alt="Sohel Shaikh"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback to initials if image doesn't load */}
                <div className="w-full h-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center hidden">
                  <span className="text-6xl font-bold text-primaryColor">
                    SS
                  </span>
                </div>
              </div>
            </div>

            {/* Floating elements around image */}
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-secondaryColor opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 rounded-full bg-primaryColor opacity-40 animate-ping"></div>
          </div>
        </div>

        {/* Content Section */}
        <div
          className={`transition-all duration-700 ease-out delay-150 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-primaryColor">Me</span>
          </h1>

          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              A passionate{" "}
              <span className="text-primaryColor font-medium">
                Computer Science & Engineering
              </span>{" "}
              graduate with a strong foundation in software development and web
              technologies. Completed my B.Tech (2022–2026) at Tulsiramji
              Gaikwad Patil College of Engineering & Technology, Nagpur.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center">
                <div className="mr-3 text-secondaryColor">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white">{location}</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="mr-3 text-secondaryColor">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Birthday</p>
                  <p className="text-white">October 7, 2005</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="mr-3 text-secondaryColor">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                      fillRule="evenodd"
                      d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Gender</p>
                  <p className="text-white">Male</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="mr-3 text-secondaryColor">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Education</p>
                  <p className="text-white">B.Tech CSE</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                <span className="w-6 h-0.5 bg-primaryColor mr-2"></span>
                Languages
              </h3>
              <div className="flex flex-wrap text-fontColor gap-2">
                <span className="px-3 py-1 bg-primaryColor bg-opacity-20 rounded-full text-sm border border-borderColor text-fontColor">
                  English
                </span>
                <span className="px-3 py-1 bg-primaryColor bg-opacity-20 rounded-full text-sm border border-borderColor text-fontColor">
                  Hindi
                </span>
                <span className="px-3 py-1 bg-primaryColor bg-opacity-20 rounded-full text-sm border border-borderColor text-fontColor">
                  Marathi
                </span>
              </div>
            </div>

            {/* The 'Know More' button is now centered on small screens */}
            <div className="pt-6 flex justify-center lg:justify-start">
              <Link to="/about">
                <button className="group relative px-6 py-3 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
                  <span className="relative z-10 flex items-center">
                    Know More
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-primaryColor bg-opacity-10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
