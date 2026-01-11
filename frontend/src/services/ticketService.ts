import api from '../lib/api';
import { Ticket } from '../types';
import { PageResponse } from '../types/api';

export interface CreateTicketRequest {
    subject: string;
    message: string;
    collegeId?: number;
    priority?: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface CreateMessageRequest {
    content: string;
}

export const ticketService = {
    create: async (data: CreateTicketRequest): Promise<Ticket> => {
        const { data: ticket } = await api.post<Ticket>('/tickets', data);
        return ticket;
    },

    getMyTickets: async (params?: { page?: number; size?: number }): Promise<PageResponse<Ticket>> => {
        const { data } = await api.get<PageResponse<Ticket>>('/tickets', { params });
        return data;
    },

    getById: async (id: number): Promise<Ticket> => {
        const { data } = await api.get<Ticket>(`/tickets/${id}`);
        return data;
    },

    addMessage: async (ticketId: number, data: CreateMessageRequest): Promise<void> => {
        await api.post(`/tickets/${ticketId}/messages`, data);
    },
};
