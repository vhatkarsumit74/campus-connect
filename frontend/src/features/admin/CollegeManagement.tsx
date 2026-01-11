import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    Search,
    MoreVertical,
    MapPin,
    PlusCircle,
    Pencil,
    Trash2,
    Building2,
    IndianRupee
} from 'lucide-react';
import api from '../../lib/api';
import { College, PageResponse } from '../../types';
import { Button } from '../../components/ui/Button';
import { CollegeForm } from './CollegeForm';
import { toast } from 'sonner';

export const CollegeManagement = () => {
    const [page, setPage] = React.useState(0);
    const [search, setSearch] = React.useState('');
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [editingCollege, setEditingCollege] = React.useState<College | null>(null);

    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['admin-colleges', page, search],
        queryFn: async () => {
            const { data } = await api.get<PageResponse<College>>('/colleges', {
                params: { page, size: 10, q: search }
            });
            return data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/admin/colleges/${id}`);
        },
        onSuccess: () => {
            toast.success('College deleted successfully');
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || 'Failed to delete college');
        }
    });

    const handleEdit = (college: College) => {
        setEditingCollege(college);
        setIsFormOpen(true);
    };

    const handleAdd = () => {
        setEditingCollege(null);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this college? This action cannot be undone.')) {
            deleteMutation.mutate(id);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">College Management</h1>
                    <p className="text-sm text-muted-foreground">Add, edit, and manage colleges and their programs.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search colleges..."
                            className="w-full h-10 pl-10 pr-4 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleAdd} className="gap-2">
                        <PlusCircle className="w-4 h-4" /> Add College
                    </Button>
                </div>
            </div>

            <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/50 border-b">
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">College</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Location</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Fees</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {isLoading ? (
                            [...Array(5)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={4} className="p-8 bg-muted/10" />
                                </tr>
                            ))
                        ) : (
                            data?.content.map((college) => (
                                <tr key={college.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold overflow-hidden">
                                                {college.imageUrl ? (
                                                    <img src={college.imageUrl} alt={college.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <Building2 className="w-5 h-5" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm max-w-md truncate" title={college.name}>{college.name}</p>
                                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                    {college.programs?.length || 0} Programs Available
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4 text-muted-foreground" />
                                            {college.city}, {college.state}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1 font-medium text-sm">
                                            <IndianRupee className="w-3.5 h-3.5" />
                                            {college.fees?.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(college)}
                                                className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                                                title="Edit College"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(college.id)}
                                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                                                title="Delete College"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        {!isLoading && data?.content.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-muted-foreground">
                                    No colleges found. Click "Add College" to create one.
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

            {isFormOpen && (
                <CollegeForm
                    onClose={() => setIsFormOpen(false)}
                    initialData={editingCollege}
                />
            )}
        </div>
    );
};
