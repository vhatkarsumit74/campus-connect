import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bookmark, MapPin, IndianRupee, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';

interface BookmarkedCollege {
    id: number;
    name: string;
    city: string;
    state: string;
    fees: number;
    website: string;
    phone: string;
    imageUrl: string;
}

const Bookmarks = () => {
    const queryClient = useQueryClient();

    const { data: bookmarks, isLoading } = useQuery({
        queryKey: ['bookmarks'],
        queryFn: async () => {
            const { data } = await api.get<BookmarkedCollege[]>('/bookmarks');
            return data;
        },
    });

    const removeMutation = useMutation({
        mutationFn: (collegeId: number) => api.delete(`/bookmarks/${collegeId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
            toast.success('Bookmark removed');
        },
        onError: () => {
            toast.error('Failed to remove bookmark');
        },
    });

    if (isLoading) {
        return (
            <div className="h-[calc(100vh-64px)] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-sm font-medium text-muted-foreground">Loading bookmarks...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30 py-12">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Bookmark className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">Saved Colleges</h1>
                        <p className="text-muted-foreground">Your bookmarked colleges for quick access</p>
                    </div>
                </div>

                {!bookmarks || bookmarks.length === 0 ? (
                    <div className="text-center py-20 border-2 border-dashed rounded-3xl bg-card">
                        <Bookmark className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-xl font-bold mb-2">No bookmarks yet</h3>
                        <p className="text-muted-foreground mb-6">Save colleges you're interested in for easy access later.</p>
                        <Link to="/colleges">
                            <Button>Browse Colleges</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookmarks.map((college) => (
                            <div key={college.id} className="bg-card border rounded-xl overflow-hidden group">
                                {college.imageUrl && (
                                    <Link to={`/colleges/${college.id}`}>
                                        <img
                                            src={college.imageUrl}
                                            alt={college.name}
                                            className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity"
                                        />
                                    </Link>
                                )}
                                <div className="p-5">
                                    <Link to={`/colleges/${college.id}`}>
                                        <h3 className="font-bold text-lg mb-2 hover:text-primary transition-colors">{college.name}</h3>
                                    </Link>
                                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                                        <MapPin className="w-3.5 h-3.5" />
                                        <span>{college.city}, {college.state}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center font-semibold text-secondary">
                                            <IndianRupee className="w-3.5 h-3.5" />
                                            <span>{college.fees?.toLocaleString() ?? 'N/A'}/yr</span>
                                        </div>
                                        <button
                                            onClick={() => removeMutation.mutate(college.id)}
                                            disabled={removeMutation.isPending}
                                            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                                            title="Remove bookmark"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Bookmarks;
