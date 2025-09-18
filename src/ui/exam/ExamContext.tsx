import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ActivityEvent,
  AnswerValue,
  Answers,
  Candidate,
  ExamContextShape,
  ExamState,
  ExamStep,
} from "./types";
import { sampleQuestions } from "./questions.sample";

const STORAGE_KEY = "exam_state_v1";

const defaultState: ExamState = {
  step: "candidate",
  questions: sampleQuestions,
  answers: {},
  flagged: [],
  activity: [],
  durationMinutes: 30,
};

const ExamContext = createContext<ExamContextShape | undefined>(undefined);

// Attempt to revive a previously stored state object defensively
function reviveState(raw: unknown): ExamState {
  if (!raw || typeof raw !== "object") return defaultState;
  const r = raw as Partial<ExamState> & Record<string, unknown>;
  return {
    ...defaultState,
    ...r,
    questions: sampleQuestions, // ensure current question set (avoid tampering)
    flagged: Array.isArray(r.flagged) ? r.flagged : [],
    activity: Array.isArray(r.activity) ? r.activity.slice(-500) : [],
  };
}

export const ExamProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<ExamState>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      return cached ? reviveState(JSON.parse(cached)) : defaultState;
    } catch {
      return defaultState;
    }
  });

  const persist = useCallback((next: ExamState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  // Timer tick ref (for potential future UI updates)
  const intervalRef = useRef<number | null>(null);
  useEffect(() => {
    if (state.step === "exam" && state.endsAt && !intervalRef.current) {
      intervalRef.current = window.setInterval(() => {
        if (Date.now() >= (state.endsAt ?? 0)) {
          finalize();
        }
      }, 1000);
    }
    if (state.step !== "exam" && intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.step, state.endsAt]);

  const setCandidate = useCallback(
    (c: Candidate) => {
      persist({ ...state, candidate: c, step: "system" });
    },
    [persist, state]
  );

  const startSystemCheck = useCallback(
    () => persist({ ...state, step: "system" }),
    [persist, state]
  );
  const completeSystemCheck = useCallback(() => {
    if (!state.candidate) return;
    const startedAt = Date.now();
    const endsAt = startedAt + state.durationMinutes * 60 * 1000;
    persist({ ...state, step: "exam", startedAt, endsAt });
  }, [persist, state]);

  const toggleFlag = useCallback(
    (id: string) => {
      const flagged = state.flagged.includes(id)
        ? state.flagged.filter((f) => f !== id)
        : [...state.flagged, id];
      persist({ ...state, flagged });
    },
    [persist, state]
  );

  const answerQuestion = useCallback(
    (id: string, value: AnswerValue) => {
      const answers: Answers = { ...state.answers, [id]: value };
      persist({ ...state, answers });
    },
    [persist, state]
  );

  const logEvent = useCallback(
    (e: Omit<ActivityEvent, "ts">) => {
      const event: ActivityEvent = { ts: Date.now(), ...e };
      const activity = [...state.activity, event].slice(-500);
      persist({ ...state, activity });
      // send to preload if available for future advanced logging
      try {
        (
          window as unknown as {
            examBridge?: { logEvent?: (ev: ActivityEvent) => void };
          }
        ).examBridge?.logEvent?.(event);
      } catch {
        /* noop */
      }
    },
    [persist, state]
  );

  const goToStep = useCallback(
    (s: ExamStep) => persist({ ...state, step: s }),
    [persist, state]
  );

  const finalize = useCallback(() => {
    if (state.step === "locked") return;
    persist({ ...state, step: "locked" });
  }, [persist, state]);

  const reset = useCallback(() => {
    persist(defaultState);
  }, [persist]);

  const timeLeftMs = useCallback(() => {
    if (!state.endsAt) return 0;
    return Math.max(0, state.endsAt - Date.now());
  }, [state.endsAt]);

  // Activity listeners (focus) simple example
  useEffect(() => {
    const onBlur = () =>
      state.step === "exam" &&
      logEvent({ type: "focus-blur", detail: "Window lost focus" });
    const onFocus = () =>
      state.step === "exam" &&
      logEvent({ type: "focus-back", detail: "Window focus restored" });
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.step]);

  const value: ExamContextShape = useMemo(
    () => ({
      ...state,
      setCandidate,
      startSystemCheck,
      completeSystemCheck,
      toggleFlag,
      answerQuestion,
      logEvent,
      goToStep,
      finalize,
      reset,
      timeLeftMs,
    }),
    [
      state,
      setCandidate,
      startSystemCheck,
      completeSystemCheck,
      toggleFlag,
      answerQuestion,
      logEvent,
      goToStep,
      finalize,
      reset,
      timeLeftMs,
    ]
  );

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
};

// Hooks are moved to separate file to satisfy fast-refresh guidance.
export { ExamContext };
