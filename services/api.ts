/**
 * Mock API Service for Emergency SOS
 * Simulates network requests to a backend server.
 */

export interface SOSRequest {
    latitude: number;
    longitude: number;
    timestamp: number;
}

export interface SOSResponse {
    success: boolean;
    message: string;
    ambulanceId?: string;
    eta?: number;
}

const SUCCESS_RATE = 0.8;
const DELAY_MS = 2000;

export const sendSOS = (data: SOSRequest): Promise<SOSResponse> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const isSuccess = Math.random() < SUCCESS_RATE;
            if (isSuccess) {
                resolve({
                    success: true,
                    message: 'Ambulance dispatched successfully.',
                    ambulanceId: `AMB-${Math.floor(Math.random() * 1000)}`,
                    eta: Math.floor(Math.random() * 15) + 5,
                });
            } else {
                reject(new Error('Failed to connect to emergency services. Please try again.'));
            }
        }, DELAY_MS);
    });
};
