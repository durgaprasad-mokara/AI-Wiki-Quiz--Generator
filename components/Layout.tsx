
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'generate' | 'history' | 'extras';
  setActiveTab: (tab: 'generate' | 'history' | 'extras') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">WQ</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">
              AI <span className="text-indigo-600">WikiQuiz</span>
            </h1>
          </div>
          <nav className="flex space-x-1 sm:space-x-4">
            <button
              onClick={() => setActiveTab('generate')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'generate'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Generate
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              History
            </button>
            <button
              onClick={() => setActiveTab('extras')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'extras'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Extras
            </button>
          </nav>
        </div>
      </header>
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} AI WikiQuiz Generator. Powered by Gemini AI.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
