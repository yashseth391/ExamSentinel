export type QuestionOption = { id: string; label: string };

export type Question = {
    id: string;
    type: 'single' | 'multi' | 'text';
    prompt: string;
    options?: QuestionOption[];
    required?: boolean;
};

export type AnswerValue = string | string[] | null;
export type Answers = Record<string, AnswerValue>;

export type Candidate = {
    name: string;
    candidateId: string;
    testCode?: string;
};

export type ActivityEvent = {
    ts: number;
    type: 'focus-blur' | 'focus-back' | 'idle' | 'resume' | 'key' | 'warning';
    detail: string;
};

export type ExamStep = 'candidate' | 'system' | 'exam' | 'summary' | 'locked';

export interface ExamState {
    candidate?: Candidate;
    step: ExamStep;
    questions: Question[];
    answers: Answers;
    flagged: string[]; // store as array for easy serialization
    activity: ActivityEvent[];
    durationMinutes: number;
    startedAt?: number;
    endsAt?: number;
}

export interface ExamContextShape extends ExamState {
    setCandidate: (c: Candidate) => void;
    startSystemCheck: () => void;
    completeSystemCheck: () => void;
    toggleFlag: (id: string) => void;
    answerQuestion: (id: string, value: AnswerValue) => void;
    logEvent: (e: Omit<ActivityEvent, 'ts'>) => void;
    goToStep: (s: ExamStep) => void;
    finalize: () => void;
    reset: () => void;
    timeLeftMs: () => number;
}