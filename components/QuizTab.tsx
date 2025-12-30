import React, { useState } from 'react';
import { CheckCircle, XCircle, Trophy, RefreshCcw } from 'lucide-react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Does OAuth 2.0 share your actual password with the Client Application?",
    options: ["Yes, always", "No, never", "Only if you trust it"],
    correctAnswer: 1,
    explanation: "Correct! OAuth relies on Tokens. The password remains strictly between the User and the Authorization Server."
  },
  {
    id: 2,
    question: "Which token is used to actually fetch data from the API?",
    options: ["Refresh Token", "Access Token", "ID Token"],
    correctAnswer: 1,
    explanation: "Correct! The Access Token is the 'key' shown at the API gate. The Refresh Token is just used to get new Access Tokens."
  },
  {
    id: 3,
    question: "In the OAuth flow, who is the 'Resource Owner'?",
    options: ["The App", "Google", "You (The User)"],
    correctAnswer: 2,
    explanation: "Correct! You own the data (photos, emails). The App is just requesting permission to access it."
  }
];

const QuizTab: React.FC = () => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleOptionClick = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);

    if (idx === questions[currentQuestionIdx].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-slate-800 rounded-xl border border-slate-700 max-w-lg mx-auto text-center">
        <Trophy className="w-20 h-20 text-yellow-400 mb-6" />
        <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
        <p className="text-slate-300 text-lg mb-8">
          You scored <span className="font-bold text-emerald-400">{score}</span> out of <span className="font-bold">{questions.length}</span>.
        </p>
        
        {score === questions.length ? (
            <p className="text-emerald-400 mb-8 font-medium">Perfect! You are an OAuth master.</p>
        ) : (
            <p className="text-slate-400 mb-8">Good effort! Review the sections to get a perfect score.</p>
        )}

        <button
          onClick={resetQuiz}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold transition-colors"
        >
          <RefreshCcw className="w-5 h-5" /> Try Again
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4 flex justify-between items-center text-slate-400 text-sm font-mono">
        <span>Question {currentQuestionIdx + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-6 leading-relaxed">{currentQ.question}</h3>
        
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            let btnClass = "w-full p-4 rounded-lg text-left border-2 transition-all font-medium ";
            
            if (showResult) {
               if (idx === currentQ.correctAnswer) {
                  btnClass += "border-emerald-500 bg-emerald-500/20 text-emerald-300";
               } else if (idx === selectedOption) {
                  btnClass += "border-red-500 bg-red-500/20 text-red-300";
               } else {
                  btnClass += "border-slate-700 text-slate-500 opacity-50";
               }
            } else {
               btnClass += "border-slate-600 hover:border-indigo-500 hover:bg-slate-700 text-slate-200";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={showResult}
                className={btnClass}
              >
                <div className="flex justify-between items-center">
                  <span>{option}</span>
                  {showResult && idx === currentQ.correctAnswer && <CheckCircle className="w-5 h-5 text-emerald-500" />}
                  {showResult && idx === selectedOption && idx !== currentQ.correctAnswer && <XCircle className="w-5 h-5 text-red-500" />}
                </div>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-6 pt-6 border-t border-slate-700 animate-in fade-in slide-in-from-bottom-2">
            <p className={`mb-4 ${selectedOption === currentQ.correctAnswer ? 'text-emerald-400' : 'text-slate-300'}`}>
              {currentQ.explanation}
            </p>
            <div className="flex justify-end">
              <button
                onClick={handleNext}
                className="bg-white text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-slate-200 transition-colors"
              >
                {currentQuestionIdx === questions.length - 1 ? 'Finish' : 'Next Question'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizTab;