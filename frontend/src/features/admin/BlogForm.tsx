import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Save, FileText, User, Type, Link } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import api from '../../lib/api';
import { toast } from 'sonner';
import { Blog } from '../../types';

const blogSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    slug: z.string().min(3, 'Slug must be at least 3 characters')
        .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
    summary: z.string().min(10, 'Summary must be at least 10 characters').max(300, 'Summary too long'),
    content: z.string().min(50, 'Content must be at least 50 characters'),
    authorName: z.string().min(2, 'Author name is required'),
});

type BlogForm = z.infer<typeof blogSchema>;

interface BlogFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    initialData?: Blog | null;
}

export const BlogForm = ({ isOpen, onClose, onSuccess, initialData }: BlogFormProps) => {
    const [isLoading, setIsLoading] = React.useState(false);
    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<BlogForm>({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            title: '',
            slug: '',
            summary: '',
            content: '',
            authorName: '',
        }
    });

    // Watch title to auto-generate slug for new posts
    const title = watch('title');

    React.useEffect(() => {
        if (!initialData && title) {
            const generatedSlug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)+/g, '');
            setValue('slug', generatedSlug);
        }
    }, [title, initialData, setValue]);

    React.useEffect(() => {
        if (isOpen && initialData) {
            reset({
                title: initialData.title,
                slug: initialData.slug,
                summary: initialData.summary,
                content: initialData.content,
                authorName: initialData.authorName,
            });
        } else if (isOpen) {
            reset({
                title: '',
                slug: '',
                summary: '',
                content: '',
                authorName: 'Admin', // Default author
            });
        }
    }, [isOpen, initialData, reset]);

    if (!isOpen) return null;

    const onSubmit = async (data: BlogForm) => {
        setIsLoading(true);
        try {
            if (initialData) {
                await api.put(`/admin/blogs/${initialData.id}`, data);
                toast.success('Blog updated successfully');
            } else {
                await api.post('/admin/blogs', data);
                toast.success('Blog published successfully');
            }
            reset();
            onSuccess();
            onClose();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to save blog');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Slide-over Panel */}
            <div className="relative w-full max-w-2xl bg-background h-full shadow-2xl p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold">{initialData ? 'Edit Blog Post' : 'New Blog Post'}</h2>
                        <p className="text-muted-foreground">
                            {initialData ? 'Update existing content.' : 'Write and publish new content.'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-muted transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold flex items-center gap-2 text-primary">
                            <FileText className="w-4 h-4" /> Content Details
                        </h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Title</label>
                            <div className="relative">
                                <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    {...register('title')}
                                    className="w-full h-10 rounded-md border bg-background pl-9 pr-3 focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="e.g. 5 Tips for JEE Preparation"
                                />
                            </div>
                            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Slug (URL)</label>
                                <div className="relative">
                                    <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        {...register('slug')}
                                        className="w-full h-10 rounded-md border bg-background pl-9 pr-3 focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                                        placeholder="e.g. 5-tips-jee-prep"
                                    />
                                </div>
                                {errors.slug && <p className="text-xs text-destructive">{errors.slug.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Author Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        {...register('authorName')}
                                        className="w-full h-10 rounded-md border bg-background pl-9 pr-3 focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="e.g. Admin"
                                    />
                                </div>
                                {errors.authorName && <p className="text-xs text-destructive">{errors.authorName.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Summary (Short Description)</label>
                            <textarea
                                {...register('summary')}
                                className="w-full h-20 rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                                placeholder="Brief summary appearing on cards..."
                            />
                            {errors.summary && <p className="text-xs text-destructive">{errors.summary.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Content (Markdown supported)</label>
                            <textarea
                                {...register('content')}
                                className="w-full h-64 rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                                placeholder="# Main Heading\n\nStart writing your blog post here..."
                            />
                            {errors.content && <p className="text-xs text-destructive">{errors.content.message}</p>}
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t">
                        <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1 gap-2" isLoading={isLoading}>
                            <Save className="w-4 h-4" /> {initialData ? 'Update Post' : 'Publish Post'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
