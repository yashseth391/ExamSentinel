import React, { useState } from "react";
import { useExam } from "../hooks";

export const CandidateSetup: React.FC = () => {
  const { setCandidate } = useExam();
  const [name, setName] = useState("");
  const [candidateId, setCandidateId] = useState("");
  const [testCode, setTestCode] = useState("");
  const [agree, setAgree] = useState(false);

  const valid = name.trim() && candidateId.trim() && agree;

  return (
    <div className="panel centered">
      <h1>Candidate Details</h1>
      <p>Please fill in your information to begin the secure test session.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (valid)
            setCandidate({
              name: name.trim(),
              candidateId: candidateId.trim(),
              testCode: testCode.trim() || undefined,
            });
        }}
        className="form-grid"
      >
        <label>
          <span>Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          <span>Candidate ID</span>
          <input
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
            required
          />
        </label>
        <label>
          <span>Test Code (optional)</span>
          <input
            value={testCode}
            onChange={(e) => setTestCode(e.target.value)}
          />
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>I affirm I will follow the test rules without assistance.</span>
        </label>
        <div className="actions">
          <button disabled={!valid} type="submit">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};
