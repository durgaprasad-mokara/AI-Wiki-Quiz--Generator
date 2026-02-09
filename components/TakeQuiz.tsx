
import React, { useState } from 'react';
import { QuizData, QuizQuestion } from '../types';

interface TakeQuizProps {
  data: QuizData;
  onClose: () => void;
}

const TakeQuiz: React.FC<TakeQuizProps> = ({ data, onClose }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = data.quiz[currentStep];
  const totalQuestions = data.quiz.length;

  const handleSelect = (option: string) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [currentStep]: option }));
  };

  const handleNext = () => {
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const score = data.quiz.filter((q, idx) => selectedAnswers[idx] === q.answer).length;

  if (showResults) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="bg-indigo-600 p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
          <div className="text-6xl font-black mb-4">{Math.round((score / totalQuestions) * 100)}%</div>
          <p className="text-indigo-100 font-medium">You scored {score} out of {totalQuestions}</p>
        </div>
        <div className="p-8 space-y-4">
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => {
                setShowResults(false);
                setCurrentStep(0);
                setSelectedAnswers({});
              }}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition"
            >
              Try Again
            </button>
            <button 
              onClick={onClose}
              className="w-full py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition"
            >
              Return to Summary
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <button onClick={onClose} className="text-slate-500 hover:text-slate-900 flex items-center gap-1 font-medium">
          &larr; Exit Quiz
        </button>
        <div className="text-slate-500 font-semibold">
          Question {currentStep + 1} of {totalQuestions}
        </div>
      </div>

      <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8">{currentQuestion.question}</h3>
        
        <div className="space-y-4 mb-8">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedAnswers[currentStep] === opt;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 group ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-md' 
                    : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold transition-colors ${
                  isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-grow font-medium">{opt}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedAnswers[currentStep]}
          className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg ${
            selectedAnswers[currentStep] 
              ? 'bg-indigo-600 hover:bg-indigo-700 translate-y-0 active:translate-y-1' 
              : 'bg-slate-300 cursor-not-allowed translate-y-0'
          }`}
        >
          {currentStep === totalQuestions - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default TakeQuiz;
