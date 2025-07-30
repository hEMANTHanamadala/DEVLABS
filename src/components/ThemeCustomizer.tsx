import React from 'react';
import { Palette, Sun, Moon, Sparkles, Leaf } from 'lucide-react';

interface ThemeCustomizerProps {
  currentTheme: string;
  setCurrentTheme: (theme: string) => void;
}

const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({ currentTheme, setCurrentTheme }) => {
  const isDark = currentTheme === 'dark';

  const themes = [
    {
      id: 'default',
      name: 'Ocean Breeze',
      icon: Sun,
      colors: ['#3B82F6', '#6366F1', '#8B5CF6'],
      description: 'Clean and modern with blue accents'
    },
    {
      id: 'dark',
      name: 'Midnight',
      icon: Moon,
      colors: ['#1F2937', '#374151', '#4B5563'],
      description: 'Dark theme for comfortable coding'
    },
    {
      id: 'purple',
      name: 'Cosmic Purple',
      icon: Sparkles,
      colors: ['#8B5CF6', '#A855F7', '#C084FC'],
      description: 'Vibrant purple with pink highlights'
    },
    {
      id: 'green',
      name: 'Forest Green',
      icon: Leaf,
      colors: ['#10B981', '#059669', '#047857'],
      description: 'Natural green tones for focus'
    }
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Palette className="w-12 h-12 text-indigo-600" />
          </div>
          <h2 className={`text-4xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Theme Customizer
          </h2>
          <p className={`text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Personalize your experience with beautiful themes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {themes.map((theme) => {
            const Icon = theme.icon;
            const isActive = currentTheme === theme.id;
            
            return (
              <div
                key={theme.id}
                onClick={() => setCurrentTheme(theme.id)}
                className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                  isActive
                    ? 'border-indigo-500 shadow-xl'
                    : isDark
                    ? 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
                    : 'border-gray-200 hover:border-gray-300 bg-white/50'
                } backdrop-blur-sm`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-xl ${
                      isActive ? 'bg-indigo-600' : 'bg-gray-600'
                    }`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {theme.name}
                      </h3>
                      <p className={`text-sm ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {theme.description}
                      </p>
                    </div>
                  </div>
                  {isActive && (
                    <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {theme.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-12 h-12 rounded-lg shadow-inner"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className={`p-8 rounded-2xl border ${
          isDark 
            ? 'bg-gray-800/50 border-gray-700' 
            : 'bg-white/50 border-gray-200'
        } backdrop-blur-sm`}>
          <h3 className={`text-2xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Theme Preview
          </h3>
          
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${
              isDark ? 'bg-gray-700' : 'bg-gray-50'
            }`}>
              <h4 className={`text-lg font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Sample Content
              </h4>
              <p className={`mb-4 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                This is how your content will look with the selected theme. 
                The colors and styling adapt to provide the best visual experience.
              </p>
              <div className="flex space-x-2">
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  Primary Button
                </button>
                <button className={`px-4 py-2 rounded-lg border transition-colors ${
                  isDark 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}>
                  Secondary Button
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThemeCustomizer;