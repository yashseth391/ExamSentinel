import React, { useEffect, useState } from "react";
import { useExam } from "../hooks";

function format(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export const TimerDisplay: React.FC = () => {
  const { timeLeftMs, step } = useExam();
  const [, force] = useState(0);
  useEffect(() => {
    if (step !== "exam") return;
    const id = setInterval(() => force((c) => c + 1), 1000);
    return () => clearInterval(id);
  }, [step]);
  const ms = timeLeftMs();
  return <span className={ms < 5 * 60 * 1000 ? "warn" : ""}>{format(ms)}</span>;
};
