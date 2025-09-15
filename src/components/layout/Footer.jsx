import React from 'react';
import { FiShield, FiGithub, FiMail, FiPhone, FiHeart } from 'react-icons/fi';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800 mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <FiShield className="w-6 h-6 text-primary-500" />
          <span className="font-bold text-white text-lg">AGRONAVIS
Smart Agriculture


</span>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
            <FiGithub className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
            <FiMail className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
            <FiPhone className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-gray-400 text-sm flex items-center gap-1">
          <span>© {year} CropGuardian. Made with</span>
          <FiHeart className="w-4 h-4 text-red-500 inline" />
          <span>for farmers.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
