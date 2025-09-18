import React from "react";
import { useExam } from "../hooks";
import type { Question } from "../types";

interface Props {
  question: Question;
}

export const QuestionView: React.FC<Props> = ({ question }) => {
  const { answers, answerQuestion, toggleFlag, flagged } = useExam();
  const value = answers[question.id];
  return (
    <div className="question">
      <div className="question-header">
        <h2>{question.prompt}</h2>
        <div className="q-actions">
          <button
            type="button"
            onClick={() => toggleFlag(question.id)}
            className={flagged.includes(question.id) ? "flagged" : ""}
          >
            {flagged.includes(question.id) ? "Unflag" : "Flag"}
          </button>
        </div>
      </div>
      {question.type === "single" && (
        <div className="options single">
          {question.options?.map((o) => (
            <label key={o.id} className="option">
              <input
                type="radio"
                name={question.id}
                value={o.id}
                checked={value === o.id}
                onChange={() => answerQuestion(question.id, o.id)}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
      )}
      {question.type === "multi" && (
        <div className="options multi">
          {question.options?.map((o) => {
            const arr = Array.isArray(value) ? value : [];
            const checked = arr.includes(o.id);
            return (
              <label key={o.id} className="option">
                <input
                  type="checkbox"
                  name={`${question.id}_${o.id}`}
                  value={o.id}
                  checked={checked}
                  onChange={() => {
                    const next = checked
                      ? arr.filter((v) => v !== o.id)
                      : [...arr, o.id];
                    answerQuestion(question.id, next);
                  }}
                />
                <span>{o.label}</span>
              </label>
            );
          })}
        </div>
      )}
      {question.type === "text" && (
        <textarea
          className="text-answer"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => answerQuestion(question.id, e.target.value)}
          rows={6}
          placeholder="Type your answer here..."
        />
      )}
    </div>
  );
};
