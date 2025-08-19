import React from 'react';
import { useQuiz } from '../QuizContext';

const Scoreboard = () => {
  const { score, questions } = useQuiz();

  return (
    <div >
      <p>Score: {score} / {questions.length}</p>
    </div>
  );
};

export default Scoreboard;
