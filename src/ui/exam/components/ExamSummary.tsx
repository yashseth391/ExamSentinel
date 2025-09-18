import React from "react";
import { useExam } from "../hooks";

export const ExamSummary: React.FC = () => {
  const { questions, answers, flagged, goToStep, finalize } = useExam();
  const answered = questions.filter((q) => {
    const v = answers[q.id];
    return v != null && (Array.isArray(v) ? v.length > 0 : true);
  }).length;
  return (
    <div className="panel centered">
      <h1>Review & Submit</h1>
      <p>
        Answered: {answered} / {questions.length}
      </p>
      <p>Flagged: {flagged.length}</p>
      <div className="actions">
        <button onClick={() => goToStep("exam")}>Return to Exam</button>
        <button className="danger" onClick={finalize}>
          Finalize & Lock
        </button>
      </div>
    </div>
  );
};
