import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">ShopEase</h3>
            <p className="text-gray-400 text-sm max-w-xs">
              A premium, functional, full-stack e-commerce experience designed for modern shoppers.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="/products" className="hover:text-white transition-colors">Products</a>
              </li>
              <li>
                <a href="/cart" className="hover:text-white transition-colors">My Cart</a>
              </li>
            </ul>
          </div>

          {/* Author/Contact Col */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Developer</h4>
            <p className="text-gray-400 text-sm">Created by Utkarsh Chandra</p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/iutkarsh15"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                title="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/uttkarsh-chandra-40164132a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built for Internship Submission.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
