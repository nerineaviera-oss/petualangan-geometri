import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../constants';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Trophy, RefreshCcw } from 'lucide-react';

const Quiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    // Auto advance after delay
    setTimeout(() => {
      if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fade-in">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-6"
        >
          <Trophy size={80} className="text-yellow-400 mx-auto" />
        </motion.div>
        <h2 className="text-3xl font-comic font-bold text-primary mb-4">Hore! Selesai!</h2>
        <p className="text-xl text-gray-700 mb-6">
          Kamu menjawab benar <span className="font-bold text-green-600 text-2xl">{score}</span> dari {QUIZ_QUESTIONS.length} soal!
        </p>
        
        <div className="w-full max-w-md bg-gray-100 rounded-full h-4 mb-8">
          <div 
            className="bg-secondary h-4 rounded-full transition-all duration-1000"
            style={{ width: `${(score / QUIZ_QUESTIONS.length) * 100}%` }}
          ></div>
        </div>

        <p className="mb-8 text-gray-600">
            {score === QUIZ_QUESTIONS.length ? "Luar biasa! Kamu jenius bangun ruang!" : "Bagus sekali! Ayo coba lagi biar makin pintar!"}
        </p>

        <button 
          onClick={restartQuiz}
          className="flex items-center px-6 py-3 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-red-500 transition-colors"
        >
          <RefreshCcw className="mr-2" /> Main Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="mb-8 flex justify-between items-center">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">
            Pertanyaan {currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
        </span>
        <span className="text-sm font-bold text-secondary">Skor: {score}</span>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border-b-8 border-gray-100 min-h-[200px] flex items-center justify-center">
        <h3 className="text-xl md:text-2xl font-comic text-center text-dark">
          {currentQuestion.question}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map((option, idx) => {
          let btnClass = "bg-white hover:bg-blue-50 border-2 border-gray-200 text-gray-700";
          
          if (isAnswered) {
             if (option === currentQuestion.correctAnswer) {
                 btnClass = "bg-green-100 border-green-500 text-green-700";
             } else if (option === selectedAnswer) {
                 btnClass = "bg-red-100 border-red-500 text-red-700";
             } else {
                 btnClass = "bg-gray-50 border-gray-100 text-gray-300 opacity-50";
             }
          }

          return (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAnswerClick(option)}
              disabled={isAnswered}
              className={`p-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-between ${btnClass}`}
            >
              <span>{option}</span>
              {isAnswered && option === currentQuestion.correctAnswer && <CheckCircle className="text-green-600" />}
              {isAnswered && option === selectedAnswer && option !== currentQuestion.correctAnswer && <XCircle className="text-red-600" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default Quiz;