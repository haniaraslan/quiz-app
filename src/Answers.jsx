import { useEffect } from "react";
import { useState } from "react";

export default function ({ currentQuestion, onResultSubmit }) {
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [currentClassName, setCurrentClassName] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    setCurrentClassName("");
    setSelectedIndex(-1);
    setIsDisabled(false);
  }, [currentQuestion.id]);

  function handleAnswer(index) {
    setCurrentClassName((prev) => (prev = "selected"));
    setIsDisabled(true);
    setSelectedIndex(index);
    let className = "";
    setTimeout(() => {
      if (index === Number(currentQuestion.correct)) {
        className = "correct";
      } else {
        className = "wrong";
      }
      setCurrentClassName((prev) => (prev = className));
      onResultSubmit({
        id: currentQuestion.id,
        resultId: index,
        class: className,
      });
    }, 500);
    }
    
  return (
    <ul id="answers">
      {currentQuestion.answers.map((answer, index) => (
        <li className="answer" key={`${currentClassName}_${index}`}>
          <button
            onClick={() => handleAnswer(index)}
            className={
              selectedIndex !== -1 && selectedIndex === index
                ? currentClassName
                : ""
            }
            disabled={isDisabled}
          >
            {answer}
          </button>
        </li>
      ))}
    </ul>
  );
}
