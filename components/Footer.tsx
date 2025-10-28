import React from 'react';
import { LogoIcon, EmailIcon, WhatsAppIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t-2 border-indigo-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-8 md:mb-0">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
              <LogoIcon className="h-7 w-7 text-indigo-400" />
              <span className="text-xl font-bold text-white tracking-wider">
                hypercloud
              </span>
            </div>
            <p className="text-indigo-300 font-semibold">Engineered for Trust. Built for Tomorrow.</p>
          </div>
          <div className="flex flex-col items-center md:items-start space-y-3">
            <a href="mailto:abdul.wakeel@hypercloud.pk" className="flex items-center gap-3 hover:text-white transition-colors">
              <EmailIcon className="h-5 w-5" />
              <span>abdul.wakeel@hypercloud.pk</span>
            </a>
            <a 
              href="https://wa.me/971526234877" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>+971 52 623 4877</span>
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} hypercloud. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
