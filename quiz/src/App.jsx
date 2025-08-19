import React from 'react';
import { QuizProvider, useQuiz } from './QuizContext';
import Question from './components/Question';
import NextButton from './components/NextButton';
import Scoreboard from './components/Scoreboard';
import Result from './components/Result';

const QuizContainer = () => {
  const { currentQuestionIndex, questions } = useQuiz();

  const isQuizEnd = currentQuestionIndex >= questions.length;

  return (
    <div >
      <Scoreboard />
      {!isQuizEnd ? (
        <>
          <Question />
          <NextButton />
        </>
      ) : (
        <Result />
      )}
    </div>
  );
};

const App = () => (
  <QuizProvider>
    <QuizContainer />
  </QuizProvider>
);

export default App;
