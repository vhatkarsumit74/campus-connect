import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Send, MessageSquare } from 'lucide-react';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';

interface BlogDetails {
    id: number;
    title: string;
    slug: string;
    summary?: string;
    content: string;
    authorName?: string;
    createdAt: string;
    updatedAt: string;
    comments: BlogComment[];
}

interface BlogComment {
    id: number;
    authorName: string;
    body: string;
    createdAt: string;
}

const BlogDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const { isAuthenticated, user } = useAuthStore();
    const queryClient = useQueryClient();
    const [commentText, setCommentText] = useState('');

    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', slug],
        queryFn: async () => {
            const { data } = await api.get<BlogDetails>(`/blogs/${slug}`);
            return data;
        },
        enabled: !!slug,
    });

    const commentMutation = useMutation({
        mutationFn: async (body: string) => {
            const response = await api.post(`/blogs/${slug}/comments`, { body });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blog', slug] });
            setCommentText('');
            toast.success('Comment posted successfully!');
        },
        onError: () => {
            toast.error('Failed to post comment');
        },
    });

    const handleSubmitComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim()) {
            toast.error('Please enter a comment');
            return;
        }
        commentMutation.mutate(commentText);
    };

    if (isLoading) {
        return (
            <div className="h-[calc(100vh-64px)] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-sm font-medium text-muted-foreground">Loading article...</p>
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-destructive mb-4">Blog Not Found</h2>
                <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist or has been removed.</p>
                <Link to="/blogs" className="text-primary font-medium hover:underline">
                    ← Back to Blogs
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30">
            {/* Back Button */}
            <div className="container mx-auto px-4 py-6">
                <Link to="/blogs" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Blogs
                </Link>
            </div>

            {/* Article */}
            <article className="container mx-auto px-4 pb-12 max-w-4xl">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">{blog.title}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        {blog.authorName && (
                            <span className="flex items-center gap-1">
                                <User className="w-4 h-4" /> {blog.authorName}
                            </span>
                        )}
                        <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" /> {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </span>
                        {blog.updatedAt !== blog.createdAt && (
                            <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" /> Updated {new Date(blog.updatedAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                </header>

                {blog.summary && (
                    <div className="bg-primary/5 border-l-4 border-primary p-4 mb-8 rounded-r-lg">
                        <p className="text-lg italic text-muted-foreground">{blog.summary}</p>
                    </div>
                )}

                <div className="prose prose-lg dark:prose-invert max-w-none">
                    {blog.content.split('\n\n').map((paragraph, idx) => (
                        <p key={idx} className="mb-4 text-foreground leading-relaxed">{paragraph}</p>
                    ))}
                </div>

                {/* Comments Section */}
                <section className="mt-12 pt-8 border-t">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <MessageSquare className="w-6 h-6" />
                        Comments ({blog.comments?.length || 0})
                    </h2>

                    {/* Comment Form for Logged-in Users */}
                    {isAuthenticated ? (
                        <form onSubmit={handleSubmitComment} className="mb-8">
                            <div className="bg-card border rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <User className="w-4 h-4 text-primary" />
                                    </div>
                                    <span className="font-medium text-foreground">Commenting as {user?.name || user?.email}</span>
                                </div>
                                <textarea
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    placeholder="Share your thoughts on this article..."
                                    rows={3}
                                    className="w-full rounded-lg border bg-background px-3 py-2 focus:ring-2 focus:ring-primary outline-none resize-none mb-3"
                                />
                                <div className="flex justify-end">
                                    <Button
                                        type="submit"
                                        className="gap-2"
                                        isLoading={commentMutation.isPending}
                                    >
                                        <Send className="w-4 h-4" /> Post Comment
                                    </Button>
                                </div>
                            </div>
                        </form>
                    ) : (
                        <div className="mb-8 bg-muted/50 border-2 border-dashed rounded-xl p-6 text-center">
                            <MessageSquare className="w-10 h-10 mx-auto text-muted-foreground/50 mb-2" />
                            <p className="text-muted-foreground mb-3">Want to join the conversation?</p>
                            <Link to="/login" className="text-primary font-medium hover:underline">
                                Log in to add a comment →
                            </Link>
                        </div>
                    )}

                    {/* Comments List */}
                    {blog.comments && blog.comments.length > 0 ? (
                        <div className="space-y-4">
                            {blog.comments.map((comment) => (
                                <div key={comment.id} className="bg-card border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-semibold">{comment.authorName || 'Anonymous'}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(comment.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-muted-foreground">{comment.body}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No comments yet. Be the first to share your thoughts!</p>
                        </div>
                    )}
                </section>
            </article>
        </div>
    );
};

export default BlogDetail;
