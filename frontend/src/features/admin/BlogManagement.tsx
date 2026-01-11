import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    Search,
    PlusCircle,
    Pencil,
    Trash2,
    FileText,
    Calendar,
    User
} from 'lucide-react';
import api from '../../lib/api';
import { Blog, PageResponse } from '../../types';
import { Button } from '../../components/ui/Button';
import { BlogForm } from './BlogForm';
import { toast } from 'sonner';

export const BlogManagement = () => {
    const [page, setPage] = React.useState(0);
    const [search, setSearch] = React.useState('');
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [editingBlog, setEditingBlog] = React.useState<Blog | null>(null);

    const queryClient = useQueryClient();

    // Use public endpoint to list blogs, as admin needs to see what everyone sees
    const { data, isLoading } = useQuery({
        queryKey: ['admin-blogs', page, search],
        queryFn: async () => {
            const { data } = await api.get<PageResponse<Blog>>('/blogs', {
                params: { page, size: 10, q: search }
            });
            return data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/admin/blogs/${id}`);
        },
        onSuccess: () => {
            toast.success('Blog post deleted successfully');
            queryClient.invalidateQueries({ queryKey: ['admin-blogs'] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || 'Failed to delete blog post');
        }
    });

    const handleEdit = (blog: Blog) => {
        setEditingBlog(blog);
        setIsFormOpen(true);
    };

    const handleAdd = () => {
        setEditingBlog(null);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
            deleteMutation.mutate(id);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Blog Management</h1>
                    <p className="text-sm text-muted-foreground">Create, edit, and manage blog posts.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search blogs..."
                            className="w-full h-10 pl-10 pr-4 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleAdd} className="gap-2">
                        <PlusCircle className="w-4 h-4" /> New Post
                    </Button>
                </div>
            </div>

            <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/50 border-b">
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Post Title</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Author</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Published</th>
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
                            data?.content.map((blog) => (
                                <tr key={blog.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm max-w-md truncate" title={blog.title}>{blog.title}</p>
                                                <p className="text-xs text-muted-foreground truncate max-w-xs">
                                                    {blog.slug}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <User className="w-3.5 h-3.5" />
                                            {blog.authorName}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(blog.publishedAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleEdit(blog)}
                                                className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                                                title="Edit Post"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(blog.id)}
                                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                                                title="Delete Post"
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
                                    No blog posts found. Click "New Post" to create one.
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

            <BlogForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSuccess={() => {
                    queryClient.invalidateQueries({ queryKey: ['admin-blogs'] });
                }}
                initialData={editingBlog}
            />
        </div>
    );
};
