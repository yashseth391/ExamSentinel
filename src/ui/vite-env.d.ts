/// <reference types="vite/client" />

interface ExamBridgeAPI {
    logEvent?: (ev: { ts: number; type: string; detail: string }) => void;
}

declare global {
    interface Window {
        examBridge?: ExamBridgeAPI;
    }
}

export { };
