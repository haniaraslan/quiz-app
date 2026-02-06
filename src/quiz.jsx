import { useState } from "react";
import Question from "./Question";
import Summary from "./Summary";

export default function Quiz() {
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState([]);
  function handleQuizCompleted(results) {
    setIsCompleted(true);
    setResults(results);
  }
  return (
    <div id="quiz">
      {!isCompleted && (
        <Question quizCompleted={handleQuizCompleted}></Question>
      )}
      {isCompleted && <Summary results={results}></Summary>}
    </div>
  );
}
