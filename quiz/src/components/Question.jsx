import React from 'react';
import { useQuiz } from '../QuizContext';
import Option from './Option';

const Question = () => {
  const { questions, currentQuestionIndex } = useQuiz();
  const question = questions[currentQuestionIndex];

  return (
    <div>
      <h2>{question.question}</h2>
      {question.options.map((opt, idx) => (
        <Option key={idx} option={opt} />
      ))}
    </div>
  );
};

export default Question;
