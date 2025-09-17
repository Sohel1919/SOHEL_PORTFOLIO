import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { skills } from '../assets/assets';
function Skills() {
const [isVisible, setIsVisible] = useState(false);
const [activeSkill, setActiveSkill] = useState(null);

useEffect(() => {
  setIsVisible(true);
  return () => setIsVisible(false);
}, []);



const languages = [
  { name: 'English', proficiency: 'Fluent' },
  { name: 'Hindi', proficiency: 'Native' },
  { name: 'Marathi', proficiency: 'Native' },
];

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
	<div className="absolute top-20 right-10 w-48 h-48 bg-purple-800 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
	<div className="absolute bottom-20 left-10 w-48 h-48 bg-indigo-900 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

	<div className="relative z-10 max-w-6xl w-full">
	  <div className={`text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
		<h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
		  My <span className="text-primaryColor">Skills</span>
		</h1>
		<p className="text-lg text-gray-300 max-w-2xl mx-auto">
		  Here are the technologies and languages I work with to create amazing digital experiences.
		</p>
	  </div>

	  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
		{/* Earth-like Skills Visualization */}
		<div className={`flex justify-center transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
		  <div className="relative w-80 h-80">
			{/* Earth-like sphere */}
			<div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-green-500 shadow-lg animate-rotate">
			  {/* Continent-like shapes */}
			  <div className="absolute top-1/4 left-1/4 w-16 h-10 bg-green-600 rounded-full opacity-70"></div>
			  <div className="absolute bottom-1/3 right-1/4 w-20 h-12 bg-green-700 rounded-full opacity-70"></div>
			  <div className="absolute top-1/3 right-1/3 w-14 h-8 bg-green-600 rounded-full opacity-70"></div>
			  <div className="absolute bottom-1/4 left-1/3 w-18 h-10 bg-green-700 rounded-full opacity-70"></div>

			  {/* Orbiting skills */}
			  {skills.map((skill, index) => {
				const angle = (index * 360 / skills.length) * (Math.PI / 180);
				const radius = 140;
				const x = radius * Math.cos(angle);
				const y = radius * Math.sin(angle);

				return (
				  <div
					key={index}
					className={`absolute w-16 h-16 rounded-full flex items-center justify-center bg-gray-900 border-2 border-borderColor transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ${
					  activeSkill === index ? 'scale-110 z-10' : 'scale-100'
					}`}
					style={{
					  left: `calc(50% + ${x}px)`,
					  top: `calc(50% + ${y}px)`,
					  transform: `translate(-50%, -50%) ${activeSkill === index ? 'scale(1.2)' : 'scale(1)'}`,
					  boxShadow: activeSkill === index ? `0 0 20px ${skill.color}` : 'none'
					}}
					onMouseEnter={() => setActiveSkill(index)}
					onMouseLeave={() => setActiveSkill(null)}
					onClick={() => setActiveSkill(index)}
				  >
					<span className="text-xs font-bold text-white">{skill.name}</span>
				  </div>
				);
			  })}
			</div>

			{/* Glow effect */}
			<div className="absolute inset-0 rounded-full bg-primaryColor opacity-10 blur-md animate-pulse"></div>
		  </div>
		</div>

		{/* Skills Details */}
		<div className={`transition-all duration-700 ease-out delay-150 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
		  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
			<span className="w-6 h-0.5 bg-primaryColor mr-2"></span>
			Technical Skills
		  </h2>

		  <div className="space-y-6 mb-10">
			{skills.map((skill, index) => (
			  <div key={index}>
				<div className="flex justify-between items-center mb-2">
				  <span className="text-gray-300 font-medium">{skill.name}</span>
				  <span className="text-gray-400 text-sm">{skill.level}%</span>
				</div>
				<div className="w-full bg-gray-800 rounded-full h-2.5">
				  <div
					className="h-2.5 rounded-full transition-all duration-1000 ease-out"
					style={{
					  width: `${skill.level}%`,
					  backgroundColor: skill.color
					}}
				  ></div>
				</div>
			  </div>
			))}
		  </div>

		  <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
			<span className="w-6 h-0.5 bg-primaryColor mr-2"></span>
			Languages
		  </h2>

		  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
			{languages.map((language, index) => (
			  <div
				key={index}
				className="bg-gray-900 bg-opacity-50 border border-borderColor rounded-lg p-4 text-center transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10"
			  >
				<h3 className="text-white font-medium">{language.name}</h3>
				<p className="text-gray-400 text-sm">{language.proficiency}</p>
			  </div>
			))}
		  </div>

		  <div className="pt-4 flex justify-center lg:justify-start">
			<Link to="/skills">
			  <button className="group relative px-6 py-3 bg-transparent border-2 border-primaryColor text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-primaryColor hover:bg-opacity-10">
				<span className="relative z-10 flex items-center">
				  Explore All Skills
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
	</div>
  </div>
);
}

export default Skills;