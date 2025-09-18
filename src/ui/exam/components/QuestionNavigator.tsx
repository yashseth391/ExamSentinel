import React from "react";
import { useExam } from "../hooks";

export const QuestionNavigator: React.FC<{
  current: string;
  onSelect: (id: string) => void;
}> = ({ current, onSelect }) => {
  const { questions, answers, flagged } = useExam();
  return (
    <nav className="navigator" aria-label="Question navigation">
      {questions.map((q, idx) => {
        const val = answers[q.id];
        const answered =
          val != null && (Array.isArray(val) ? val.length > 0 : true);
        const isFlagged = flagged.includes(q.id);
        return (
          <button
            key={q.id}
            className={[
              "nav-btn",
              current === q.id ? "current" : "",
              answered ? "answered" : "",
              isFlagged ? "flagged" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onSelect(q.id)}
          >
            {idx + 1}
          </button>
        );
      })}
    </nav>
  );
};
