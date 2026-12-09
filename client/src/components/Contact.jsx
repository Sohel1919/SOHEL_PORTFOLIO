import React, { useState, useEffect } from 'react';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaPaperPlane, 
  FaMapMarkerAlt,
  FaLinkedin, 
  FaGithub, 
  FaInstagram,
  FaDiscord
} from 'react-icons/fa';
import { location } from '../assets/assets';
import { SiGmail, SiLeetcode } from 'react-icons/si';
import { useForm, ValidationError } from '@formspree/react';

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [state, handleSubmit] = useForm("mkgvlpke"); // Replace with your Formspree form ID
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      href: 'https://www.linkedin.com/in/sohel-shaikh-6704b2317?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BagSgfvVGQxG9IBtlLK%2FzHg%3D%3D',
      color: 'hover:text-blue-600',
      bgColor: 'hover:bg-blue-600',
      className: 'bg-blue-500'
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      href: 'https://github.com/Sohel1919',
      color: 'hover:text-gray-800',
      bgColor: 'hover:bg-gray-800',
      className: 'bg-gray-700'
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      href: 'https://www.instagram.com/shaikh_sohel.js/',
      color: 'hover:text-pink-600',
      bgColor: 'hover:bg-pink-600',
      className: 'bg-pink-500'
    },
    {
      name: 'LeetCode',
      icon: SiLeetcode,
      href: 'https://leetcode.com/u/sohel1919/',
      color: 'hover:text-blue-400',
      bgColor: 'hover:bg-blue-400',
      className: 'bg-blue-400'
    },
    {
      name: 'Gmail',
      icon: SiGmail,
      href: 'mailto:shaikhsohel01919@gmail.com',
      color: 'hover:text-red-600',
      bgColor: 'hover:bg-red-600',
      className: 'bg-red-500'
    },
    {
      name: 'Discord',
      icon: FaDiscord,
      href: 'https://discord.com',
      color: 'hover:text-indigo-600',
      bgColor: 'hover:bg-indigo-600',
      className: 'bg-indigo-500'
    }
  ];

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
            Get In <span className="text-primaryColor">Touch</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        {state.succeeded ? (
          <div className="bg-green-900 bg-opacity-50 backdrop-blur-md border border-green-500 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Thank You!</h2>
            <p className="text-lg text-gray-300">
              Your message has been sent successfully. I'll get back to you soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className={`bg-gray-900 bg-opacity-30 backdrop-blur-md border border-borderColor rounded-2xl p-8 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-2xl font-bold text-white mb-6">Send me a message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-2">
                      First Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                        <FaUser className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="pl-10 w-full px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primaryColor transition-all duration-300"
                        placeholder="Your first name"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-2">
                      Last Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                        <FaUser className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="pl-10 w-full px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primaryColor transition-all duration-300"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                      <FaEnvelope className="w-5 h-5" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="pl-10 w-full px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primaryColor transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <ValidationError 
                    prefix="Email" 
                    field="email"
                    errors={state.errors}
                    className="text-red-400 text-sm mt-1"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                      <FaPhone className="w-5 h-5" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="pl-10 w-full px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primaryColor transition-all duration-300"
                      placeholder="+91 1234567890"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-gray-800 bg-opacity-50 border border-borderColor rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primaryColor transition-all duration-300"
                    placeholder="Tell me about your project or inquiry..."
                  />
                  <ValidationError 
                    prefix="Message" 
                    field="message"
                    errors={state.errors}
                    className="text-red-400 text-sm mt-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className={`w-full py-4 px-6 bg-primaryColor text-white rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:bg-indigo-700 flex items-center justify-center ${
                    state.submitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {state.submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane className="ml-2 w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className={`space-y-8 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Contact Details */}
              <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md border border-borderColor rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="mt-1 mr-4 text-primaryColor">
                      <FaEnvelope className="w-5 h-5" />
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
                      <FaPhone className="w-5 h-5" />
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
                      <FaMapMarkerAlt className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Location</p>
                      <p className="text-white">{location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Follow Me */}
              <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md border border-borderColor rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Follow Me</h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center justify-center text-white ${social.className} hover-lift`}
                      aria-label={`Follow on ${social.name}`}
                    >
                      <social.icon className="w-6 h-6 mb-2 transition-all duration-300 group-hover:scale-110" />
                      <span className="text-xs font-medium">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability Status */}
              <div className="bg-gray-900 bg-opacity-30 backdrop-blur-md border border-borderColor rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Availability</h2>
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-green-400 font-medium">Available for new projects</span>
                </div>
                <p className="text-gray-400 text-sm">
                  I'm currently accepting new projects and would love to hear about your ideas. 
                  Typically respond within 24 hours.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contact;