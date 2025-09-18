import React, { useEffect, useState } from "react";
import { useExam } from "../hooks";

export const SystemCheck: React.FC = () => {
  const { completeSystemCheck, candidate } = useExam();
  const [checks, setChecks] = useState<
    { label: string; ok: boolean; detail?: string }[]
  >([]);

  useEffect(() => {
    const results: { label: string; ok: boolean; detail?: string }[] = [];
    // Basic viewport size
    const sizeOk = window.innerWidth >= 1024 && window.innerHeight >= 600;
    results.push({
      label: "Screen size",
      ok: sizeOk,
      detail: `${window.innerWidth}x${window.innerHeight}`,
    });
    // Storage availability
    try {
      localStorage.setItem("tmp_check", "1");
      localStorage.removeItem("tmp_check");
      results.push({ label: "Local storage", ok: true });
    } catch {
      results.push({ label: "Local storage", ok: false });
    }
    // Offline readiness (navigator.onLine just for info)
    results.push({
      label: "Offline capability (baseline)",
      ok: true,
      detail: navigator.onLine ? "Online now" : "Offline now",
    });
    setChecks(results);
  }, []);

  const allOk = checks.length > 0 && checks.every((c) => c.ok);

  return (
    <div className="panel centered">
      <h1>System Check</h1>
      <p>Welcome {candidate?.name}. We are verifying the environment.</p>
      <ul className="checklist">
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? "ok" : "fail"}>
            <strong>{c.label}:</strong> {c.ok ? "OK" : "Issue"}{" "}
            {c.detail && <em>({c.detail})</em>}
          </li>
        ))}
      </ul>
      <div className="actions">
        <button disabled={!allOk} onClick={completeSystemCheck}>
          Start Exam
        </button>
      </div>
    </div>
  );
};
