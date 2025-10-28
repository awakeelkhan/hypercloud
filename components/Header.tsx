import React, { useState, useEffect } from 'react';
import { LogoIcon, EmailIcon, WhatsAppIcon } from './icons';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  const phoneNumber = '971526234877';
  const message = encodeURIComponent(
    `Hello hypercloud team, I'd like to book a session.`
  );
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group" aria-label="hypercloud Home">
            <LogoIcon className="h-8 w-8 text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300" />
            <span className="text-2xl font-bold text-white tracking-wider group-hover:text-gray-200 transition-colors duration-300">
              hypercloud
            </span>
          </a>

          {/* Contact Info & CTA */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6 text-sm">
              <a href="mailto:abdul-wakeel@hotmail.com" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <EmailIcon className="h-4 w-4" />
                abdul-wakeel@hotmail.com
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <WhatsAppIcon className="h-4 w-4" />
                +971 52 623 4877
              </a>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-5 rounded-lg text-sm hover:bg-indigo-500 transform hover:scale-105 transition-all duration-300"
            >
              Book a Session
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
