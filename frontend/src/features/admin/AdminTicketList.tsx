import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
    Search,
    Filter,
    MessageSquare,
    User,
    School,
    Clock,
    CheckCircle2,
    AlertCircle,
    XCircle
} from 'lucide-react';
import api from '../../lib/api';
import { Ticket, PageResponse } from '../../types';
import { Button } from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const AdminTicketList = () => {
    const navigate = useNavigate();
    const [page, setPage] = React.useState(0);
    const [status, setStatus] = React.useState<string>('');

    const { data, isLoading } = useQuery({
        queryKey: ['admin-tickets', page, status],
        queryFn: async () => {
            const { data } = await api.get<PageResponse<Ticket>>('/admin/tickets', {
                params: { page, size: 10, status: status || undefined }
            });
            return data;
        }
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'OPEN': return 'bg-blue-100 text-blue-700';
            case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-700';
            case 'RESOLVED': return 'bg-green-100 text-green-700';
            case 'CLOSED': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'OPEN': return <AlertCircle className="w-3 h-3" />;
            case 'IN_PROGRESS': return <Clock className="w-3 h-3" />;
            case 'RESOLVED': return <CheckCircle2 className="w-3 h-3" />;
            case 'CLOSED': return <XCircle className="w-3 h-3" />;
            default: return <Clock className="w-3 h-3" />;
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Support Tickets</h1>
                    <p className="text-sm text-muted-foreground">Manage and respond to student inquiries.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-card border rounded-lg p-1">
                        <Button
                            variant={status === '' ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setStatus('')}
                        >
                            All
                        </Button>
                        <Button
                            variant={status === 'OPEN' ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setStatus('OPEN')}
                            className="text-blue-600"
                        >
                            Open
                        </Button>
                        <Button
                            variant={status === 'IN_PROGRESS' ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setStatus('IN_PROGRESS')}
                            className="text-yellow-600"
                        >
                            In Progress
                        </Button>
                        <Button
                            variant={status === 'RESOLVED' ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setStatus('RESOLVED')}
                            className="text-green-600"
                        >
                            Resolved
                        </Button>
                    </div>
                </div>
            </div>

            <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/50 border-b">
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Subject</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Student</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Date</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {isLoading ? (
                            [...Array(5)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={5} className="p-8 bg-muted/10" />
                                </tr>
                            ))
                        ) : (
                            data?.content.map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <MessageSquare className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm max-w-md truncate">{ticket.subject}</p>
                                                {ticket.collegeName && (
                                                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                                        <School className="w-3 h-3" /> {ticket.collegeName}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        {/* Note: Ticket DTO currently lacks user name, assuming it might be added or we just show 'Student' for now if missing */}
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <User className="w-3.5 h-3.5" />
                                            Student {/* Backend TODO: Add student name to Ticket Summary */}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                                            {getStatusIcon(ticket.status)}
                                            {ticket.status.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-sm text-muted-foreground">
                                            {new Date(ticket.createdAt).toLocaleDateString()}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => navigate(`/admin/tickets/${ticket.id}`)}
                                        >
                                            View Details
                                        </Button>
                                    </td>
                                </tr>
                            ))
                        )}
                        {!isLoading && data?.content.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-12 text-center text-muted-foreground">
                                    <div className="flex flex-col items-center gap-2">
                                        <CheckCircle2 className="w-8 h-8 text-muted-foreground/50" />
                                        <p>No tickets found matching the selected status.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination Controls */}
                {data && data.totalPages > 1 && (
                    <div className="flex items-center justify-between p-4 border-t bg-muted/50">
                        <div className="text-sm text-muted-foreground">
                            Page {page + 1} of {data.totalPages}
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPage(p => Math.max(0, p - 1))}
                                disabled={page === 0}
                            >
                                Previous
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPage(p => Math.min(data.totalPages - 1, p + 1))}
                                disabled={page === data.totalPages - 1}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
