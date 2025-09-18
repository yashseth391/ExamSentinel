import React from "react";
import { useExam } from "../hooks";

export const LockedScreen: React.FC = () => {
  const { reset } = useExam();
  return (
    <div className="panel centered">
      <h1>Exam Locked</h1>
      <p>
        Your answers have been finalized. This screen can now be reviewed by an
        evaluator.
      </p>
      <div className="actions">
        <button onClick={reset}>Reset (admin only)</button>
      </div>
    </div>
  );
};
