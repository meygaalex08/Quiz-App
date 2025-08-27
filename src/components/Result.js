import React from "react";

function Result({ score, setShowResult, setScore }) {
  const handleRestart = () => {
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="result-container">
      <h2>Quiz Completed!</h2>
      <p>Your Score: <span>{score}</span></p>
      <button className="restart-btn" onClick={handleRestart}>Restart Quiz</button>
    </div>
  );
}

export default Result;
