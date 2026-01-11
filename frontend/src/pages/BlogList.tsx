import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { Blog } from '../types';
import { PageResponse } from '../types/api';

const BlogList = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: async () => {
            const { data } = await api.get<PageResponse<Blog>>('/blogs');
            return data;
        },
    });

    if (isLoading) {
        return (
            <div className="h-[calc(100vh-64px)] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-sm font-medium text-muted-foreground">Loading blogs...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-destructive mb-4">Error Loading Blogs</h2>
                <p className="text-muted-foreground">Unable to fetch blog posts. Please try again later.</p>
            </div>
        );
    }

    const blogs = data?.content || [];

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30">
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-secondary py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Blog & Resources</h1>
                    <p className="text-white/80 max-w-2xl mx-auto">
                        Stay updated with the latest news, tips, and insights about college admissions and education.
                    </p>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="container mx-auto px-4 py-12">
                {blogs.length === 0 ? (
                    <div className="text-center py-16">
                        <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-xl font-semibold mb-2">No Blogs Yet</h3>
                        <p className="text-muted-foreground">Check back soon for helpful articles and guides.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog) => (
                            <article key={blog.id} className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                                {blog.imageUrl && (
                                    <img
                                        src={blog.imageUrl}
                                        alt={blog.title}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <div className="p-6">
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {blog.tags?.map((tag) => (
                                            <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h2 className="text-xl font-bold mb-2 line-clamp-2">{blog.title}</h2>
                                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{blog.summary}</p>
                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1">
                                                <User className="w-3.5 h-3.5" />
                                                {blog.authorName}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {new Date(blog.publishedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/blogs/${blog.slug}`}
                                        className="mt-4 inline-flex items-center gap-1 text-primary font-medium hover:underline"
                                    >
                                        Read More <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogList;
