import React from 'react';
import { useQuiz } from '../QuizContext';

const Option = ({ option }) => {
  const { selectedOption, setSelectedOption } = useQuiz();

  return (
    <button
      onClick={() => setSelectedOption(option)}
      style={{
        backgroundColor: selectedOption === option ? '#d3d3d3' : '#fff',
        margin: '5px'
      }}
    >
      {option}
    </button>
  );
};

export default Option;
