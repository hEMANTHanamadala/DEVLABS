import React, { useState } from 'react';
import { Play, Copy, Download, RefreshCw } from 'lucide-react';

interface CodePlaygroundProps {
  currentTheme: string;
}

const CodePlayground: React.FC<CodePlaygroundProps> = ({ currentTheme }) => {
  const [htmlCode, setHtmlCode] = useState(`<div class="container">
  <h1>Hello World!</h1>
  <p>Welcome to the code playground</p>
  <button onclick="changeColor()">Change Color</button>
</div>`);

  const [cssCode, setCssCode] = useState(`.container {
  text-align: center;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

h1 {
  color: #4f46e5;
  margin-bottom: 1rem;
}

button {
  background: linear-gradient(45deg, #4f46e5, #7c3aed);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
  transition: transform 0.2s;
}

button:hover {
  transform: scale(1.05);
}`);

  const [jsCode, setJsCode] = useState(`function changeColor() {
  const colors = ['#4f46e5', '#7c3aed', '#ec4899', '#10b981', '#f59e0b'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector('h1').style.color = randomColor;
}`);

  const isDark = currentTheme === 'dark';

  const runCode = () => {
    const iframe = document.getElementById('preview') as HTMLIFrameElement;
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <style>${cssCode}</style>
        </head>
        <body>
          ${htmlCode}
          <script>${jsCode}</script>
        </body>
        </html>
      `);
      doc.close();
    }
  };

  React.useEffect(() => {
    runCode();
  }, [htmlCode, cssCode, jsCode]);

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className={`text-4xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Code Playground
          </h2>
          <p className={`text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Write HTML, CSS, and JavaScript and see the results instantly
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
          <div className="space-y-4">
            <div className={`rounded-lg border ${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className={`flex items-center justify-between p-3 border-b ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={`font-semibold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>HTML</span>
                <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={htmlCode}
                onChange={(e) => setHtmlCode(e.target.value)}
                className={`w-full h-32 p-3 font-mono text-sm resize-none focus:outline-none ${
                  isDark 
                    ? 'bg-gray-800 text-gray-300' 
                    : 'bg-white text-gray-900'
                }`}
                placeholder="Enter HTML code..."
              />
            </div>

            <div className={`rounded-lg border ${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className={`flex items-center justify-between p-3 border-b ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={`font-semibold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>CSS</span>
                <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={cssCode}
                onChange={(e) => setCssCode(e.target.value)}
                className={`w-full h-40 p-3 font-mono text-sm resize-none focus:outline-none ${
                  isDark 
                    ? 'bg-gray-800 text-gray-300' 
                    : 'bg-white text-gray-900'
                }`}
                placeholder="Enter CSS code..."
              />
            </div>

            <div className={`rounded-lg border ${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <div className={`flex items-center justify-between p-3 border-b ${
                isDark ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={`font-semibold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>JavaScript</span>
                <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={jsCode}
                onChange={(e) => setJsCode(e.target.value)}
                className={`w-full h-32 p-3 font-mono text-sm resize-none focus:outline-none ${
                  isDark 
                    ? 'bg-gray-800 text-gray-300' 
                    : 'bg-white text-gray-900'
                }`}
                placeholder="Enter JavaScript code..."
              />
            </div>

            <div className="flex space-x-2">
              <button
                onClick={runCode}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Run Code</span>
              </button>
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className={`rounded-lg border ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className={`flex items-center justify-between p-3 border-b ${
              isDark ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <span className={`font-semibold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>Preview</span>
              <RefreshCw className="w-4 h-4 cursor-pointer" onClick={runCode} />
            </div>
            <iframe
              id="preview"
              className="w-full h-full rounded-b-lg"
              style={{ minHeight: '500px' }}
              title="Code Preview"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodePlayground;