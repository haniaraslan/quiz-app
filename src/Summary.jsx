import { useMemo } from "react";
import summaryImg from "./assets/quiz-complete.png";
import questions from "./questions";

export default function Summary({ results }) {
  console.log(results);
  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    results.forEach((result) => {
      if (result.class === "skipped") skipped++;
      else if (result.class === "correct") correct++;
      else if (result.class === "wrong") wrong++;
    });
    const correctPercentage = Math.round((correct / questions.length) * 100);
    const wrongPercentage = Math.round((wrong / questions.length) * 100);
    const skippedPercentage = Math.round((skipped / questions.length) * 100);

    return { correctPercentage, wrongPercentage, skippedPercentage };
  }, [results]);

  const resultMap = useMemo(() => {
    const map = {};
    results.forEach((result) => {
      map[result.id] = result.class;
    });
    return map;
  }, [results]);

  return (
    <div id="summary">
      <img src={summaryImg} />
      <h2>quiz completed!</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{stats.skippedPercentage}%</span>
          <span className="text">skipped</span>
        </p>
        <p>
          <span className="number">{stats.correctPercentage}%</span>
          <span className="text">correct</span>
        </p>
        <p>
          <span className="number">{stats.wrongPercentage}%</span>
          <span className="text">wrong</span>
        </p>
      </div>
      <ol>
        {questions.map((question, index) => (
          <li key={question.id}>
            <h3>{index + 1}</h3>
            <p className="question"> {question.text}</p>
            <p className={`user-answer ${resultMap[question.id]}`}>
              {question.answers[Number(question.correct)]}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
