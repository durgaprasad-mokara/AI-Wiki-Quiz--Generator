
import React, { useState, useMemo } from 'react';
import { QuizData } from '../types';

interface HistoryProps {
  quizzes: QuizData[];
  onViewDetails: (quiz: QuizData) => void;
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ quizzes, onViewDetails, onDelete }) => {
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const sortedQuizzes = useMemo(() => {
    return [...quizzes].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [quizzes, sortOrder]);

  if (quizzes.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-slate-200">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No quizzes generated yet</h3>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">Generate your first quiz from a Wikipedia article to start building your knowledge base.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sort by date:</span>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setSortOrder('newest')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
              sortOrder === 'newest'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Newest First
          </button>
          <button
            onClick={() => setSortOrder('oldest')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
              sortOrder === 'oldest'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Oldest First
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Article Title</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Questions</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Generated On</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedQuizzes.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{q.title}</div>
                    <div className="text-xs text-slate-400 truncate max-w-[200px]">{q.url}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {q.quiz.length} Questions
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                    {new Date(q.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button 
                      onClick={() => onViewDetails(q)}
                      className="text-indigo-600 hover:text-indigo-900 font-semibold text-sm"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => onDelete(q.id)}
                      className="text-slate-400 hover:text-rose-600 font-semibold text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
