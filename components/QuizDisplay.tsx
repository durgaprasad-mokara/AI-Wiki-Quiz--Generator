
import React, { useState } from 'react';
import { QuizData, QuizQuestion, Difficulty } from '../types';

interface QuizDisplayProps {
  data: QuizData;
  onTakeQuiz?: () => void;
}

const QuizDisplay: React.FC<QuizDisplayProps> = ({ data, onTakeQuiz }) => {
  const getDifficultyColor = (d: string) => {
    switch (d.toLowerCase()) {
      case 'easy': return 'bg-emerald-100 text-emerald-700';
      case 'medium': return 'bg-amber-100 text-amber-700';
      case 'hard': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Info */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{data.title}</h2>
        <p className="text-slate-600 leading-relaxed mb-6">{data.summary}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Key People</h4>
            <div className="flex flex-wrap gap-2">
              {data.key_entities.people.map(p => (
                <span key={p} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">{p}</span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Organizations</h4>
            <div className="flex flex-wrap gap-2">
              {data.key_entities.organizations.map(o => (
                <span key={o} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">{o}</span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Locations</h4>
            <div className="flex flex-wrap gap-2">
              {data.key_entities.locations.map(l => (
                <span key={l} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">{l}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Source:</span>
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:underline truncate max-w-xs">
              {data.url}
            </a>
          </div>
          {onTakeQuiz && (
            <button 
              onClick={onTakeQuiz}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md hover:shadow-lg active:scale-95"
            >
              Take the Quiz
            </button>
          )}
        </div>
      </div>

      {/* Quiz Questions List */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          Generated Questions
          <span className="text-sm font-normal text-slate-500">({data.quiz.length} total)</span>
        </h3>
        <div className="grid grid-cols-1 gap-6">
          {data.quiz.map((q, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 group hover:border-indigo-200 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </span>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getDifficultyColor(q.difficulty)}`}>
                  {q.difficulty}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-4">{q.question}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {q.options.map((opt, oIdx) => (
                  <div 
                    key={oIdx} 
                    className={`p-3 rounded-lg border text-sm transition ${
                      opt === q.answer 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium' 
                        : 'bg-slate-50 border-slate-100 text-slate-600'
                    }`}
                  >
                    <span className="inline-block w-6 font-bold opacity-50">{String.fromCharCode(65 + oIdx)}.</span>
                    {opt}
                  </div>
                ))}
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-sm text-indigo-900">
                  <span className="font-bold text-indigo-700 mr-2">Explanation:</span>
                  {q.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Topics */}
      <div className="bg-slate-900 text-white rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6">Continue Your Learning Journey</h3>
        <p className="text-slate-400 mb-6">Based on this article, explore these related Wikipedia topics:</p>
        <div className="flex flex-wrap gap-3">
          {data.related_topics.map(topic => (
            <a 
              key={topic}
              href={`https://en.wikipedia.org/wiki/${encodeURIComponent(topic.replace(/\s+/g, '_'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm font-medium transition-colors"
            >
              {topic}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizDisplay;
