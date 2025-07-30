import React from 'react';
import { Code2, Github, Twitter, Mail, Heart } from 'lucide-react';

interface FooterProps {
  currentTheme: string;
}

const Footer: React.FC<FooterProps> = ({ currentTheme }) => {
  const isDark = currentTheme === 'dark';

  return (
    <footer className={`border-t ${
      isDark 
        ? 'bg-gray-900/50 border-gray-700 text-gray-300' 
        : 'bg-white/50 border-gray-200 text-gray-600'
    } backdrop-blur-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Code2 className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                DevLab
              </span>
            </div>
            <p className={`text-lg mb-6 max-w-md ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Your personal development playground for learning, experimenting, 
              and building amazing web experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className={`font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Features
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Code Playground</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Theme Customizer</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Learning Modules</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Live Preview</a></li>
            </ul>
          </div>

          <div>
            <h3 className={`font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Resources
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Examples</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Community</a></li>
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <p className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>for developers everywhere</span>
          </p>
          <p className="mt-4 md:mt-0">
            © 2024 DevLab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;