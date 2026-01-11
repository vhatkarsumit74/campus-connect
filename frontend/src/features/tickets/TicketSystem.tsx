import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MessageSquare, Plus, Clock, CheckCircle2, AlertCircle, X, Send, ArrowLeft, User } from 'lucide-react';
import api from '../../lib/api';
import { Ticket } from '../../types';
import { Button } from '../../components/ui/Button';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import { useAuthStore } from '../../store/authStore';

interface CreateTicketForm {
  subject: string;
  description: string;
}

interface TicketMessage {
  id: number;
  author: string;
  body: string;
  createdAt: string;
}

interface TicketDetails {
  id: number;
  subject: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  collegeId?: number;
  collegeName?: string;
  messages: TicketMessage[];
}

export const TicketSystem = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [form, setForm] = useState<CreateTicketForm>({ subject: '', description: '' });
  const [replyText, setReplyText] = useState('');

  const { data: tickets, isLoading } = useQuery({
    queryKey: ['tickets'],
    queryFn: async () => {
      const { data } = await api.get<{ content: Ticket[] }>('/tickets');
      return data.content || [];
    }
  });

  // Fetch ticket details when one is selected
  const { data: ticketDetails, isLoading: isLoadingDetails } = useQuery({
    queryKey: ['ticket', selectedTicketId],
    queryFn: async () => {
      const { data } = await api.get<TicketDetails>(`/tickets/${selectedTicketId}`);
      return data;
    },
    enabled: !!selectedTicketId,
  });

  const createMutation = useMutation({
    mutationFn: async (data: CreateTicketForm) => {
      const response = await api.post('/tickets', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      toast.success('Ticket created successfully!');
      setIsModalOpen(false);
      setForm({ subject: '', description: '' });
    },
    onError: () => {
      toast.error('Failed to create ticket');
    },
  });

  const replyMutation = useMutation({
    mutationFn: async (body: string) => {
      const response = await api.post(`/tickets/${selectedTicketId}/messages`, { body });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ticket', selectedTicketId] });
      setReplyText('');
      toast.success('Reply sent!');
    },
    onError: () => {
      toast.error('Failed to send reply');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.description.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    createMutation.mutate(form);
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) {
      toast.error('Please enter a message');
      return;
    }
    replyMutation.mutate(replyText);
  };

  const statusIcons: Record<string, React.ReactNode> = {
    OPEN: <AlertCircle className="w-4 h-4 text-blue-500" />,
    IN_PROGRESS: <Clock className="w-4 h-4 text-orange-500" />,
    RESOLVED: <CheckCircle2 className="w-4 h-4 text-teal-500" />,
    CLOSED: <CheckCircle2 className="w-4 h-4 text-muted-foreground" />,
  };

  const statusColors: Record<string, string> = {
    OPEN: 'bg-blue-100 text-blue-700',
    IN_PROGRESS: 'bg-orange-100 text-orange-700',
    RESOLVED: 'bg-teal-100 text-teal-700',
    CLOSED: 'bg-gray-100 text-gray-700',
  };

  // Ticket Detail View
  if (selectedTicketId && ticketDetails) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button
          onClick={() => setSelectedTicketId(null)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Tickets
        </button>

        <div className="bg-card border rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold mb-2">{ticketDetails.subject}</h1>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${statusColors[ticketDetails.status] || statusColors.OPEN}`}>
                    {ticketDetails.status?.replace('_', ' ')}
                  </span>
                  <span>Created {formatDistanceToNow(new Date(ticketDetails.createdAt))} ago</span>
                  {ticketDetails.collegeName && (
                    <span>• College: {ticketDetails.collegeName}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="p-6 space-y-4 max-h-[400px] overflow-y-auto bg-muted/30">
            {ticketDetails.messages?.length > 0 ? (
              ticketDetails.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.author === user?.name || msg.author === user?.email ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-xl p-4 ${msg.author === user?.name || msg.author === user?.email
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border'
                    }`}>
                    <div className="flex items-center gap-2 mb-1 text-xs opacity-70">
                      <User className="w-3 h-3" />
                      <span className="font-medium">{msg.author || 'Support'}</span>
                      <span>•</span>
                      <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="whitespace-pre-wrap">{msg.body}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No messages yet</p>
              </div>
            )}
          </div>

          {/* Reply Form */}
          <div className="p-6 border-t bg-card">
            <form onSubmit={handleReply} className="flex gap-3">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 h-11 rounded-lg border bg-background px-4 focus:ring-2 focus:ring-primary outline-none"
              />
              <Button type="submit" className="gap-2" isLoading={replyMutation.isPending}>
                <Send className="w-4 h-4" /> Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Loading ticket details
  if (selectedTicketId && isLoadingDetails) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button
          onClick={() => setSelectedTicketId(null)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Tickets
        </button>
        <div className="bg-card border rounded-2xl p-12 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  // Ticket List View
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Support Tickets</h1>
          <p className="text-muted-foreground">Need help? Raise a ticket and our team will assist you.</p>
        </div>
        <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> New Ticket
        </Button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-muted animate-pulse" />
          ))
        ) : (
          tickets?.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => setSelectedTicketId(ticket.id)}
              className="bg-card border rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="mt-1">
                    {statusIcons[ticket.status] || statusIcons.OPEN}
                  </div>
                  <div>
                    <h3 className="font-bold group-hover:text-primary transition-colors">
                      {ticket.subject}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase tracking-wider ${statusColors[ticket.status] || statusColors.OPEN}`}>
                        {ticket.status?.replace('_', ' ')}
                      </span>
                      <span>•</span>
                      <span>Created {formatDistanceToNow(new Date(ticket.createdAt))} ago</span>
                    </div>
                    {ticket.collegeName && (
                      <p className="text-xs text-muted-foreground mt-1">College: {ticket.collegeName}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {!isLoading && (!tickets || tickets.length === 0) && (
          <div className="text-center py-16 bg-muted/30 rounded-2xl border-2 border-dashed">
            <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-bold">No tickets yet</h3>
            <p className="text-muted-foreground mb-6">Have a question? We're here to help.</p>
            <Button variant="outline" onClick={() => setIsModalOpen(true)}>Create Your First Ticket</Button>
          </div>
        )}
      </div>

      {/* Create Ticket Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card border rounded-2xl w-full max-w-lg mx-4 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold">Create New Ticket</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Brief summary of your issue"
                  className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe your issue in detail..."
                  rows={5}
                  className="w-full rounded-lg border bg-background px-3 py-2 focus:ring-2 focus:ring-primary outline-none resize-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="gap-2"
                  isLoading={createMutation.isPending}
                >
                  <Send className="w-4 h-4" /> Submit Ticket
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
