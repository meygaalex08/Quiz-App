import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="app-container">
      <h1 className="title">🎯 React Quiz Challenge</h1>
      {showResult ? (
        <Result score={score} setShowResult={setShowResult} setScore={setScore} />
      ) : (
        <Quiz setScore={setScore} setShowResult={setShowResult} />
      )}
    </div>
  );
}

export default App;
