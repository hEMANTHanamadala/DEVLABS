import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Code, Zap } from 'lucide-react';

interface HeroProps {
  currentTheme: string;
}

const Hero: React.FC<HeroProps> = ({ currentTheme }) => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const isDark = currentTheme === 'dark';
  
  const phrases = [
    'Learn by doing',
    'Customize everything',
    'Build amazing things',
    'Master web development'
  ];

  useEffect(() => {
    const currentPhrase = phrases[currentIndex];
    if (typedText.length < currentPhrase.length) {
      const timeout = setTimeout(() => {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setTypedText('');
        setCurrentIndex((prev) => (prev + 1) % phrases.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [typedText, currentIndex]);

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl mx-4"></div>
      
      <div className="relative max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
            isDark 
              ? 'bg-gray-800 text-gray-300 border border-gray-700' 
              : 'bg-white text-gray-600 border border-gray-200'
          } shadow-lg`}>
            <Sparkles className="w-4 h-4 mr-2 text-indigo-500" />
            Your Personal Development Playground
          </div>
        </div>

        <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {typedText}
          </span>
          <span className="animate-pulse">|</span>
        </h1>

        <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Welcome to your interactive learning environment. Experiment with code, 
          customize themes, and master web development through hands-on practice.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2">
            <Code className="w-5 h-5" />
            <span>Start Coding</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className={`px-8 py-4 rounded-xl font-semibold text-lg border-2 transition-all duration-300 flex items-center space-x-2 ${
            isDark 
              ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}>
            <Zap className="w-5 h-5" />
            <span>Explore Features</span>
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { icon: Code, title: 'Interactive Coding', desc: 'Write and test code in real-time' },
            { icon: Sparkles, title: 'Theme Customization', desc: 'Personalize your experience' },
            { icon: Zap, title: 'Instant Learning', desc: 'See results immediately' }
          ].map(({ icon: Icon, title, desc }, index) => (
            <div key={index} className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
              isDark 
                ? 'bg-gray-800/50 border-gray-700 text-white' 
                : 'bg-white/50 border-gray-200 text-gray-900'
            }`}>
              <Icon className="w-12 h-12 text-indigo-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;