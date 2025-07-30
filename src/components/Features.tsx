import React from 'react';
import { Code2, Palette, BookOpen, Zap, Globe, Settings } from 'lucide-react';

interface FeaturesProps {
  currentTheme: string;
}

const Features: React.FC<FeaturesProps> = ({ currentTheme }) => {
  const isDark = currentTheme === 'dark';

  const features = [
    {
      icon: Code2,
      title: 'Live Code Editor',
      description: 'Write HTML, CSS, and JavaScript with syntax highlighting and instant preview.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Palette,
      title: 'Theme Customizer',
      description: 'Switch between multiple themes and customize colors to match your style.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BookOpen,
      title: 'Learning Modules',
      description: 'Structured tutorials and exercises to improve your web development skills.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'See your changes in real-time with hot reload and error highlighting.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Globe,
      title: 'Responsive Design',
      description: 'Test your creations across different screen sizes and devices.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Settings,
      title: 'Advanced Tools',
      description: 'Access developer tools, console, and debugging features.',
      color: 'from-gray-500 to-slate-500'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Learn & Create
            </span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Powerful tools and features designed to accelerate your learning journey
            and help you build amazing web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description, color }, index) => (
            <div
              key={index}
              className={`group p-8 rounded-2xl border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                isDark 
                  ? 'bg-gray-800/50 border-gray-700 hover:bg-gray-800' 
                  : 'bg-white/50 border-gray-200 hover:bg-white backdrop-blur-sm'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className={`text-2xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {title}
              </h3>
              
              <p className={`text-lg leading-relaxed ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;