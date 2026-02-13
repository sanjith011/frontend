import { create } from 'zustand';

interface SOSState {
    status: 'IDLE' | 'COUNTDOWN' | 'SENDING' | 'CONFIRMED' | 'ERROR';
    ambulanceData: any | null;
    setStatus: (status: SOSState['status']) => void;
    setAmbulanceData: (data: any) => void;
    resetSOS: () => void;
}

export const useSOSStore = create<SOSState>((set) => ({
    status: 'IDLE',
    ambulanceData: null,
    setStatus: (status) => set({ status }),
    setAmbulanceData: (data) => set({ ambulanceData: data }),
    resetSOS: () => set({ status: 'IDLE', ambulanceData: null }),
}));