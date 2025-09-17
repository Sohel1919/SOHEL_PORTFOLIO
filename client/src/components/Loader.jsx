import React, { useEffect, useState } from 'react';

const Loader = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Hide loader after completion
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-md">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primaryColor rounded-full opacity-20 animate-ping"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-secondaryColor rounded-full opacity-20 animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-purple-500 rounded-full opacity-20 animate-ping" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Main loader animation */}
        <div className="relative mb-8">
          {/* Outer ring */}
          <div className="w-24 h-24 border-4 border-gray-700 rounded-full"></div>
          
          {/* Animated ring */}
          <div className="absolute top-0 left-0 w-24 h-24 border-4 border-transparent rounded-full border-t-primaryColor animate-spin-slow"></div>
          
          {/* Inner ring */}
          <div className="absolute top-3 left-3 w-18 h-18 border-4 border-gray-600 rounded-full"></div>
          
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primaryColor rounded-full animate-pulse"></div>
          
          {/* Orbiting dots */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-secondaryColor rounded-full animate-orbit"></div>
          <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full animate-orbit-reverse" style={{ animationDelay: '0.3s' }}></div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-indigo-400 rounded-full animate-orbit" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-violet-400 rounded-full animate-orbit-reverse" style={{ animationDelay: '0.9s' }}></div>
        </div>

        {/* Progress text */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Loading Portfolio</h2>
          <p className="text-gray-400">Preparing amazing content...</p>
        </div>

        {/* Progress bar */}
        <div className="w-64 bg-gray-800 bg-opacity-50 rounded-full h-2 mb-4 overflow-hidden">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-primaryColor to-purple-600 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          >
            <div className="w-full h-full bg-gradient-to-r from-primaryColor to-purple-600 animate-progress-glow"></div>
          </div>
        </div>

        {/* Progress percentage */}
        <div className="text-primaryColor font-mono text-sm">
          {Math.min(100, Math.round(progress))}%
        </div>

        {/* Floating particles */}
        <div className="absolute -top-10 -left-10 w-4 h-4 bg-primaryColor rounded-full opacity-30 animate-float"></div>
        <div className="absolute -bottom-5 -right-5 w-3 h-3 bg-secondaryColor rounded-full opacity-40 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-10 right-10 w-2 h-2 bg-purple-400 rounded-full opacity-50 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export default Loader;