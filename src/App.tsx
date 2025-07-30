import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import CodePlayground from './components/CodePlayground';
import ThemeCustomizer from './components/ThemeCustomizer';
import LearningModules from './components/LearningModules';
import Footer from './components/Footer';

function App() {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [activeSection, setActiveSection] = useState('home');

  const themeClasses = {
    default: 'bg-gradient-to-br from-blue-50 to-indigo-100',
    dark: 'bg-gradient-to-br from-gray-900 to-gray-800',
    purple: 'bg-gradient-to-br from-purple-50 to-pink-100',
    green: 'bg-gradient-to-br from-green-50 to-emerald-100'
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${themeClasses[currentTheme as keyof typeof themeClasses]}`}>
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        currentTheme={currentTheme}
      />
      
      {activeSection === 'home' && (
        <>
          <Hero currentTheme={currentTheme} />
          <Features currentTheme={currentTheme} />
        </>
      )}
      
      {activeSection === 'playground' && (
        <CodePlayground currentTheme={currentTheme} />
      )}
      
      {activeSection === 'themes' && (
        <ThemeCustomizer 
          currentTheme={currentTheme} 
          setCurrentTheme={setCurrentTheme} 
        />
      )}
      
      {activeSection === 'learn' && (
        <LearningModules currentTheme={currentTheme} />
      )}
      
      <Footer currentTheme={currentTheme} />
    </div>
  );
}

export default App;