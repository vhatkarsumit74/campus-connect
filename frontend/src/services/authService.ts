import api from '../lib/api';
import { User } from '../types';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export const authService = {
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const { data } = await api.post<AuthResponse>('/auth/login', credentials);
        return data;
    },

    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const { data: response } = await api.post<AuthResponse>('/auth/register', data);
        return response;
    },

    getCurrentUser: async (): Promise<User> => {
        const { data } = await api.get<User>('/me');
        return data;
    },
};
