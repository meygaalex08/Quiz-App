import React, { useEffect, useState } from "react";
import quizData from "../quizData.json";

function Quiz({ setScore, setShowResult }) {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
  setQuestions(quizData);

  const timer = setInterval(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        clearInterval(timer);
        setShowResult(true);
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [setShowResult]);


  const handleAnswer = () => {
    if (selected === questions[currentQ].answer) {
      setScore(prev => prev + 1);
    }
    setSelected("");
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  if (questions.length === 0) return <h2>Loading Quiz...</h2>;

  return (
    <div className="quiz-container">
      <div className="timer">⏳ {timeLeft}s</div>
      <h2 className="question">{questions[currentQ].question}</h2>
      <div className="options">
        {questions[currentQ].options.map((option, idx) => (
          <button
            key={idx}
            className={`option-btn ${selected === option ? "selected" : ""}`}
            onClick={() => setSelected(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <button className="next-btn" onClick={handleAnswer} disabled={!selected}>
        {currentQ + 1 === questions.length ? "Finish Quiz" : "Next"}
      </button>
    </div>
  );
}

export default Quiz;
