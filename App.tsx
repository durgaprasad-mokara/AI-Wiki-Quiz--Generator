
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import QuizDisplay from './components/QuizDisplay';
import TakeQuiz from './components/TakeQuiz';
import History from './components/History';
import ChatBot from './components/ChatBot';
import ImageGen from './components/ImageGen';
import { generateQuizFromWiki } from './services/gemini';
import { QuizData } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generate' | 'history' | 'extras'>('generate');
  const [wikiUrl, setWikiUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<QuizData | null>(null);
  const [quizHistory, setQuizHistory] = useState<QuizData[]>([]);
  const [takeQuizMode, setTakeQuizMode] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage to simulate database
  useEffect(() => {
    const saved = localStorage.getItem('dk_quiz_history');
    if (saved) {
      try {
        setQuizHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved history", e);
      }
    }
  }, []);

  // Save history whenever it changes
  useEffect(() => {
    localStorage.setItem('dk_quiz_history', JSON.stringify(quizHistory));
  }, [quizHistory]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wikiUrl.trim()) return;

    setIsGenerating(true);
    setError(null);
    setCurrentQuiz(null);
    setTakeQuizMode(false);

    try {
      const data = await generateQuizFromWiki(wikiUrl);
      setCurrentQuiz(data);
      setQuizHistory(prev => [data, ...prev]);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate quiz. Please check the URL and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleViewDetails = (quiz: QuizData) => {
    setCurrentQuiz(quiz);
    setTakeQuizMode(false);
    setActiveTab('generate');
  };

  const handleDeleteHistory = (id: string) => {
    setQuizHistory(prev => prev.filter(q => q.id !== id));
    if (currentQuiz?.id === id) setCurrentQuiz(null);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'generate' && (
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Hero / Input Section */}
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Master Any Topic with <span className="text-indigo-600">AI</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Paste a Wikipedia URL and let our AI generate a deep-learning quiz for you in seconds.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-grow relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <input
                type="url"
                value={wikiUrl}
                onChange={(e) => setWikiUrl(e.target.value)}
                placeholder="https://en.wikipedia.org/wiki/Artificial_intelligence"
                required
                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:ring-0 outline-none transition-all shadow-sm hover:border-slate-300"
              />
            </div>
            <button
              type="submit"
              disabled={isGenerating}
              className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl active:scale-95 disabled:bg-slate-300 disabled:shadow-none"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </div>
              ) : 'Generate Quiz'}
            </button>
          </form>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl text-center font-medium animate-in fade-in zoom-in-95">
              {error}
            </div>
          )}

          {currentQuiz && !takeQuizMode && (
            <QuizDisplay data={currentQuiz} onTakeQuiz={() => setTakeQuizMode(true)} />
          )}

          {currentQuiz && takeQuizMode && (
            <TakeQuiz data={currentQuiz} onClose={() => setTakeQuizMode(false)} />
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Quiz History</h2>
              <p className="text-slate-500">Track and revisit your previous learning sessions.</p>
            </div>
          </div>
          <History 
            quizzes={quizHistory} 
            onViewDetails={handleViewDetails} 
            onDelete={handleDeleteHistory}
          />
        </div>
      )}

      {activeTab === 'extras' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">AI Concept Visualizer</h2>
            <p className="text-slate-500 mb-6">Create stunning images of complex concepts using Gemini Pro.</p>
            <ImageGen />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Knowledge Assistant</h2>
            <p className="text-slate-500 mb-6">Chat with our AI to clarify doubts or explore new topics.</p>
            <ChatBot />
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
