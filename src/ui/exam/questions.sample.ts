import type { Question } from './types';

export const sampleQuestions: Question[] = [
    {
        id: 'q1',
        type: 'single',
        prompt: 'Which protocol is used for secure HTTP traffic?',
        options: [
            { id: 'a', label: 'FTP' },
            { id: 'b', label: 'SSH' },
            { id: 'c', label: 'TLS/SSL' },
            { id: 'd', label: 'SMTP' }
        ],
        required: true
    },
    {
        id: 'q2',
        type: 'multi',
        prompt: 'Select all JavaScript frameworks.',
        options: [
            { id: 'a', label: 'React' },
            { id: 'b', label: 'Laravel' },
            { id: 'c', label: 'Vue' },
            { id: 'd', label: 'Django' }
        ]
    },
    {
        id: 'q3',
        type: 'text',
        prompt: 'Briefly explain event bubbling in the DOM.'
    }
];