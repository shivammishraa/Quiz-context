import React, { createContext, useContext, useState } from 'react';

const QuizContext = createContext();

const initialQuestions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Paris", "Berlin", "Madrid", "Rome"],
    answer: "Paris"
  },
  {
    id: 2,
    question: "Which language is used in React?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  }
];

export const QuizProvider = ({ children }) => {
  const [questions, setQuestions] = useState(initialQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const nextQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedOption === currentQuestion.answer) {
      setScore(prev => prev + 1);
    }
    setSelectedOption("");
    setCurrentQuestionIndex(prev => prev + 1);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedOption("");
  };

  return (
    <QuizContext.Provider value={{
      questions,
      currentQuestionIndex,
      score,
      selectedOption,
      setSelectedOption,
      nextQuestion,
      restartQuiz
    }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => useContext(QuizContext);
