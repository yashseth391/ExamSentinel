import React from "react";
import { useExam } from "../hooks";

export const ActivityPanel: React.FC = () => {
  const { activity } = useExam();
  return (
    <div className="activity-panel" aria-label="Activity log">
      <h3>Activity</h3>
      <ul>
        {activity
          .slice(-100)
          .reverse()
          .map((ev) => (
            <li key={ev.ts}>
              <time dateTime={new Date(ev.ts).toISOString()}>
                {new Date(ev.ts).toLocaleTimeString()}
              </time>{" "}
              — {ev.type}: {ev.detail}
            </li>
          ))}
      </ul>
    </div>
  );
};
