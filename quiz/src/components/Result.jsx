import React from 'react';
import { useQuiz } from '../QuizContext';

const Result = () => {
  const { score, questions, restartQuiz } = useQuiz();
  const percentage = ((score / questions.length) * 100).toFixed(0);

  return (
    <div>
      <h2>Quiz Completed!</h2>
      <p>You scored {score} out of {questions.length} ({percentage}%)</p>
      <button onClick={restartQuiz}>Restart Quiz</button>
    </div>
  );
};

export default Result;
