import { useContext } from 'react';
import { ExamContext } from './ExamContext';
import type { Question } from './types';

export function useExam() {
    const ctx = useContext(ExamContext);
    if (!ctx) throw new Error('useExam must be used within ExamProvider');
    return ctx;
}

export function useQuestion(id: string): Question | undefined {
    const { questions } = useExam();
    return questions.find(q => q.id === id);
}
