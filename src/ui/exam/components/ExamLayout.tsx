import React, { useState } from "react";
import { useExam } from "../hooks";
import { QuestionNavigator } from "./QuestionNavigator";
import { QuestionView } from "./QuestionView";
import { ActivityPanel } from "./ActivityPanel";
import { TimerDisplay } from "./TimerDisplay";

export const ExamLayout: React.FC = () => {
  const { questions, finalize, goToStep, candidate } = useExam();
  const [current, setCurrent] = useState(questions[0]?.id ?? "");
  const q = questions.find((x) => x.id === current) ?? questions[0];

  return (
    <div className="exam-shell">
      <header className="top-bar">
        <div className="branding">Offline Proctored Exam</div>
        <div className="status">
          <TimerDisplay /> {candidate?.name}
        </div>
        <div className="controls">
          <button onClick={() => goToStep("summary")}>Summary</button>
          <button className="danger" onClick={finalize}>
            Finish
          </button>
        </div>
      </header>
      <div className="main-grid">
        <aside className="left-col">
          <QuestionNavigator current={q.id} onSelect={setCurrent} />
        </aside>
        <main className="center-col">{q && <QuestionView question={q} />}</main>
        <aside className="right-col">
          <ActivityPanel />
        </aside>
      </div>
    </div>
  );
};
