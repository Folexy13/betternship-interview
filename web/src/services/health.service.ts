import apiClient from './api';

export interface PingResponse {
  message: string;
  status: string;
}

export const healthService = {
  ping: async (): Promise<PingResponse> => {
    const response = await apiClient.get<PingResponse>('/ping');
    return response.data;
  },
};
