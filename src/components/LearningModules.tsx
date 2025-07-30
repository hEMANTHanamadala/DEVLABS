import React, { useState } from 'react';
import { BookOpen, CheckCircle, Clock, Star, ArrowRight } from 'lucide-react';

interface LearningModulesProps {
  currentTheme: string;
}

const LearningModules: React.FC<LearningModulesProps> = ({ currentTheme }) => {
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const isDark = currentTheme === 'dark';

  const modules = [
    {
      id: 1,
      title: 'HTML Fundamentals',
      description: 'Learn the building blocks of web pages with semantic HTML',
      duration: '2 hours',
      difficulty: 'Beginner',
      topics: ['Elements & Tags', 'Attributes', 'Semantic HTML', 'Forms'],
      progress: 100
    },
    {
      id: 2,
      title: 'CSS Styling & Layout',
      description: 'Master styling and modern layout techniques',
      duration: '3 hours',
      difficulty: 'Beginner',
      topics: ['Selectors', 'Flexbox', 'Grid', 'Responsive Design'],
      progress: 75
    },
    {
      id: 3,
      title: 'JavaScript Basics',
      description: 'Add interactivity with JavaScript fundamentals',
      duration: '4 hours',
      difficulty: 'Intermediate',
      topics: ['Variables', 'Functions', 'DOM Manipulation', 'Events'],
      progress: 45
    },
    {
      id: 4,
      title: 'React Components',
      description: 'Build dynamic UIs with React components and hooks',
      duration: '5 hours',
      difficulty: 'Intermediate',
      topics: ['JSX', 'Props', 'State', 'Hooks'],
      progress: 20
    },
    {
      id: 5,
      title: 'Advanced CSS',
      description: 'Animations, transitions, and modern CSS features',
      duration: '3 hours',
      difficulty: 'Advanced',
      topics: ['Animations', 'CSS Variables', 'Advanced Selectors', 'CSS Grid'],
      progress: 0
    },
    {
      id: 6,
      title: 'API Integration',
      description: 'Connect your apps to external services and APIs',
      duration: '4 hours',
      difficulty: 'Advanced',
      topics: ['Fetch API', 'Async/Await', 'Error Handling', 'Authentication'],
      progress: 0
    }
  ];

  const toggleComplete = (moduleId: number) => {
    setCompletedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'Advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <BookOpen className="w-12 h-12 text-indigo-600" />
          </div>
          <h2 className={`text-4xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Learning Modules
          </h2>
          <p className={`text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Structured learning path to master web development
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {modules.map((module) => {
            const isCompleted = completedModules.includes(module.id);
            
            return (
              <div
                key={module.id}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                  isDark 
                    ? 'bg-gray-800/50 border-gray-700 hover:bg-gray-800' 
                    : 'bg-white/50 border-gray-200 hover:bg-white backdrop-blur-sm'
                } shadow-lg hover:shadow-xl`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className={`text-xl font-bold ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {module.title}
                      </h3>
                      {isCompleted && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                    <p className={`text-sm mb-3 ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {module.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {module.duration}
                    </span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    getDifficultyColor(module.difficulty)
                  }`}>
                    {module.difficulty}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Progress
                    </span>
                    <span className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {module.progress}%
                    </span>
                  </div>
                  <div className={`w-full bg-gray-200 rounded-full h-2 ${
                    isDark ? 'bg-gray-700' : 'bg-gray-200'
                  }`}>
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className={`text-sm font-semibold mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Topics Covered:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {module.topics.map((topic, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 rounded-lg text-xs ${
                          isDark 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2">
                    <span>Continue Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleComplete(module.id)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      isCompleted
                        ? 'bg-green-600 text-white border-green-600'
                        : isDark
                        ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`mt-12 p-8 rounded-2xl border text-center ${
          isDark 
            ? 'bg-gray-800/50 border-gray-700' 
            : 'bg-white/50 border-gray-200'
        } backdrop-blur-sm`}>
          <h3 className={`text-2xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Ready to Start Learning?
          </h3>
          <p className={`text-lg mb-6 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Begin your journey with our structured learning path designed for all skill levels.
          </p>
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
            Start Your First Module
          </button>
        </div>
      </div>
    </section>
  );
};

export default LearningModules;