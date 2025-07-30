import React from 'react';
import { Code2, Palette, BookOpen, Home, Play } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  currentTheme: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection, currentTheme }) => {
  const isDark = currentTheme === 'dark';
  
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'playground', label: 'Playground', icon: Play },
    { id: 'themes', label: 'Themes', icon: Palette },
    { id: 'learn', label: 'Learn', icon: BookOpen }
  ];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
      isDark 
        ? 'bg-gray-900/80 border-gray-700 text-white' 
        : 'bg-white/80 border-gray-200 text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Code2 className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              DevLab
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : isDark
                    ? 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>

          <div className="md:hidden">
            <button className={`p-2 rounded-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              <Code2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;