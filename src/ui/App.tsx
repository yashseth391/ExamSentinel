import React from "react";
import "./App.css";
import "./proctor.css";
import { ExamProvider } from "./exam/ExamContext";
import { useExam } from "./exam/hooks";
import { CandidateSetup } from "./exam/components/CandidateSetup";
import { SystemCheck } from "./exam/components/SystemCheck";
import { ExamLayout } from "./exam/components/ExamLayout";
import { ExamSummary } from "./exam/components/ExamSummary";
import { LockedScreen } from "./exam/components/LockedScreen";

const StepRouter: React.FC = () => {
  const { step } = useExam();
  switch (step) {
    case "candidate":
      return <CandidateSetup />;
    case "system":
      return <SystemCheck />;
    case "exam":
      return <ExamLayout />;
    case "summary":
      return <ExamSummary />;
    case "locked":
      return <LockedScreen />;
    default:
      return <div>Unknown step.</div>;
  }
};

const App: React.FC = () => (
  <ExamProvider>
    <StepRouter />
  </ExamProvider>
);

export default App;
