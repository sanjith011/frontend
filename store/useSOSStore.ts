import { create } from 'zustand';

export type SOSState = 'IDLE' | 'COUNTDOWN' | 'SENDING' | 'CONFIRMED' | 'ERROR';

interface AmbulanceData {
    ambulanceId?: string;
    eta?: number;
}

interface SOSStore {
    status: SOSState;
    ambulanceData: AmbulanceData | null;
    errorMessage: string;
    setStatus: (status: SOSState) => void;
    setAmbulanceData: (data: AmbulanceData | null) => void;
    setErrorMessage: (msg: string) => void;
    reset: () => void;
}

export const useSOSStore = create<SOSStore>((set) => ({
    status: 'IDLE',
    ambulanceData: null,
    errorMessage: '',
    setStatus: (status) => set({ status }),
    setAmbulanceData: (data) => set({ ambulanceData: data }),
    setErrorMessage: (msg) => set({ errorMessage: msg }),
    reset: () => set({ status: 'IDLE', ambulanceData: null, errorMessage: '' }),
}));
