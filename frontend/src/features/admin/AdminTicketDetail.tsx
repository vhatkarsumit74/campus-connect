import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    ArrowLeft,
    Send,
    CheckCircle2,
    AlertCircle,
    Clock,
    Archive,
    User,
    School,
    Building2
} from 'lucide-react';
import api from '../../lib/api';
import { Ticket, TicketMessage } from '../../types';
import { Button } from '../../components/ui/Button';
import { toast } from 'sonner';
import { useAuthStore } from '../../store/authStore';

interface TicketDetail extends Ticket {
    messages: TicketMessage[];
    description: string;
}

export const AdminTicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { user } = useAuthStore();
    const [newMessage, setNewMessage] = React.useState('');
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const { data: ticket, isLoading } = useQuery({
        queryKey: ['admin-ticket', id],
        queryFn: async () => {
            const { data } = await api.get<TicketDetail>(`/admin/tickets/${id}`);
            return data;
        },
        enabled: !!id
    });

    // Scroll to bottom when messages load or change
    React.useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [ticket?.messages]);

    const sendMutation = useMutation({
        mutationFn: async (content: string) => {
            await api.post(`/admin/tickets/${id}/messages`, { body: content });
        },
        onSuccess: () => {
            setNewMessage('');
            queryClient.invalidateQueries({ queryKey: ['admin-ticket', id] });
            toast.success('Reply sent');
        },
        onError: (error: any) => {
            toast.error('Failed to send message');
        }
    });

    const statusMutation = useMutation({
        mutationFn: async (status: string) => {
            await api.patch(`/admin/tickets/${id}/status`, { status });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-ticket', id] });
            queryClient.invalidateQueries({ queryKey: ['admin-tickets'] }); // Refresh list too
            toast.success('Status updated');
        },
        onError: (error: any) => {
            toast.error('Failed to update status');
        }
    });

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        sendMutation.mutate(newMessage);
    };

    if (isLoading) {
        return (
            <div className="p-8 flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!ticket) return null;

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col">
            {/* Header */}
            <div className="bg-card border-b px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/admin/tickets')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            {ticket.subject}
                            <span className={`text-xs px-2 py-0.5 rounded-full border ${ticket.status === 'OPEN' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                ticket.status === 'RESOLVED' ? 'bg-green-50 text-green-700 border-green-200' :
                                    'bg-gray-50 text-gray-700 border-gray-200'
                                }`}>
                                {ticket.status}
                            </span>
                        </h1>
                        <p className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(ticket.createdAt).toLocaleString()}</span>
                            {ticket.collegeName && <span className="flex items-center gap-1"><School className="w-3 h-3" /> {ticket.collegeName}</span>}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {ticket.status !== 'RESOLVED' && (
                        <Button
                            variant="outline"
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            onClick={() => statusMutation.mutate('RESOLVED')}
                            isLoading={statusMutation.isPending}
                        >
                            <CheckCircle2 className="w-4 h-4 mr-2" /> Mark Resolved
                        </Button>
                    )}
                    {ticket.status !== 'CLOSED' && (
                        <Button
                            variant="outline"
                            onClick={() => statusMutation.mutate('CLOSED')}
                            isLoading={statusMutation.isPending}
                        >
                            <Archive className="w-4 h-4 mr-2" /> Close
                        </Button>
                    )}
                    {ticket.status === 'CLOSED' && (
                        <Button
                            variant="outline"
                            onClick={() => statusMutation.mutate('OPEN')}
                            isLoading={statusMutation.isPending}
                        >
                            <AlertCircle className="w-4 h-4 mr-2" /> Re-open
                        </Button>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-hidden flex">
                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-muted/30">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* Original Description */}
                        <div className="flex gap-4 max-w-3xl mx-auto">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                <User className="w-4 h-4" />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-baseline gap-2">
                                    <span className="font-semibold text-sm">Student</span>
                                    <span className="text-xs text-muted-foreground">Original Request</span>
                                </div>
                                <div className="p-4 bg-background border rounded-lg shadow-sm text-sm whitespace-pre-wrap">
                                    {ticket.description}
                                </div>
                            </div>
                        </div>

                        {/* Messages */}
                        {ticket.messages?.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex gap-4 max-w-3xl mx-auto ${msg.isAdmin ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.isAdmin ? 'bg-primary text-primary-foreground' : 'bg-blue-100 text-blue-600'
                                    }`}>
                                    {msg.isAdmin ? <Building2 className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                </div>
                                <div className={`space-y-1 max-w-[80%] ${msg.isAdmin ? 'items-end flex flex-col' : ''}`}>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-semibold text-sm">{msg.senderName || (msg.isAdmin ? 'Support Team' : 'Student')}</span>
                                        <span className="text-xs text-muted-foreground">{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <div className={`p-4 rounded-lg shadow-sm text-sm whitespace-pre-wrap ${msg.isAdmin ? 'bg-primary text-primary-foreground' : 'bg-background border'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Reply Input */}
                    <div className="p-4 bg-background border-t">
                        <form onSubmit={handleSend} className="max-w-3xl mx-auto flex gap-4">
                            <input
                                className="flex-1 bg-muted/50 border-0 focus:ring-2 focus:ring-primary rounded-lg px-4"
                                placeholder="Type your reply..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                disabled={sendMutation.isPending || ticket.status === 'CLOSED'}
                            />
                            <Button
                                type="submit"
                                size="icon"
                                disabled={!newMessage.trim() || sendMutation.isPending || ticket.status === 'CLOSED'}
                            >
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
