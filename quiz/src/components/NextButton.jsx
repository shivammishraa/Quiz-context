import React from 'react';
import { useQuiz } from '../QuizContext';

const NextButton = () => {
  const { selectedOption, nextQuestion, questions, currentQuestionIndex } = useQuiz();

  return (
    <button
      onClick={nextQuestion}
      disabled={!selectedOption}
    >
      {currentQuestionIndex < questions.length - 1 ? "Next" : "Finish"}
    </button>
  );
};

export default NextButton;
