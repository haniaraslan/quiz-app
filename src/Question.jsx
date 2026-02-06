import Answers from "./Answers.jsx";
import questions from "./questions.js";
import { useState, useEffect } from "react";
const MAX_INDEX = questions.length;

export default function Question({ quizCompleted }) {
  const [remainingTime, setRemainingTime] = useState(5000);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [answered, setAnswered] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(
    questions[questionIndex]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    const timeout = setTimeout(() => {
      if (!answered) {
        handleResults({
          id: currentQuestion.id,
          resultId: -1,
          class: "skipped",
        });
      }
      if (questionIndex + 1 < MAX_INDEX) {
        setQuestionIndex((prev) => prev + 1);
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [questionIndex, answered]);

  useEffect(() => {
    setAnswered(false);
    setCurrentQuestion(questions[questionIndex]);
    setRemainingTime(5000);
  }, [questionIndex]);

  function handleResults(result) {
    setAnswered(true);
    setResults((prev) => {
      const updated = [...prev, result];
      if (updated.length === questions.length) {
        quizCompleted(updated);
      }
      return updated;
    });
  }

  return (
    <>
      <div id="question">
        <progress value={remainingTime} max={5000}></progress>
        <h2>{currentQuestion.text}</h2>
        <Answers
          currentQuestion={currentQuestion}
          onResultSubmit={handleResults}
        ></Answers>
      </div>
    </>
  );
}
