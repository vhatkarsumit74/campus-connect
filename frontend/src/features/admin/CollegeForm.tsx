import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { X, Save, AlertCircle, Building2, BookOpen, MapPin, Globe, Phone, FileText, Image } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../lib/api';
import { Button } from '../../components/ui/Button';
import { College } from '../../types';
import { ProgramList } from './components/ProgramList';

const collegeSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    city: z.string().optional(),
    state: z.string().optional(),
    fees: z.number().min(0).optional(),
    website: z.string().url().optional().or(z.literal('')),
    phone: z.string().optional(),
    description: z.string().optional(),
    imageUrl: z.string().url().optional().or(z.literal('')),
});

type CollegeFormType = z.infer<typeof collegeSchema>;

interface CollegeFormProps {
    onClose: () => void;
    initialData?: College | null;
}

export const CollegeForm = ({ onClose, initialData }: CollegeFormProps) => {
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = React.useState<'details' | 'programs'>('details');

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm<CollegeFormType>({
        resolver: zodResolver(collegeSchema),
        defaultValues: {
            name: '',
            city: '',
            state: '',
            fees: 0,
            website: '',
            phone: '',
            description: '',
            imageUrl: ''
        }
    });

    // Fetch fresh data if editing. usage of initialData is primarily for ID and initial state.
    const { data: fetchResponse } = useQuery({
        queryKey: ['college', initialData?.id],
        queryFn: async () => {
            if (!initialData?.id) return null;
            const res = await api.get<College>(`/colleges/${initialData.id}`);
            return res.data;
        },
        enabled: !!initialData?.id,
    });

    const collegeData = fetchResponse || initialData;

    React.useEffect(() => {
        if (collegeData) {
            reset({
                name: collegeData.name,
                city: collegeData.city || '',
                state: collegeData.state || '',
                fees: collegeData.fees || 0,
                website: collegeData.website || '',
                phone: collegeData.contactPhone || collegeData.phone || '',
                description: collegeData.description || '',
                imageUrl: collegeData.imageUrl || ''
            });
        }
    }, [collegeData, reset]);

    const mutation = useMutation({
        mutationFn: async (data: CollegeFormType) => {
            if (initialData) {
                await api.put(`/admin/colleges/${initialData.id}`, data);
            } else {
                const res = await api.post('/admin/colleges', data);
                return res.data; // Return new college data to potentially switch to edit mode
            }
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
            toast.success(initialData ? 'College updated' : 'College created');

            // If we created a new college, we could ideally switch to edit mode.
            // For now, user flow closes the modal.
            onClose();
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || 'Failed to save college');
        }
    });

    const onSubmit = (data: CollegeFormType) => {
        mutation.mutate(data);
    };

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex justify-end transition-all duration-300">
            <div className="w-full max-w-2xl bg-background border-l h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                <div className="border-b px-6 py-4 flex items-center justify-between bg-muted/40">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            {initialData ? 'Edit College' : 'Add New College'}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {initialData ? 'Update details and manage programs' : 'Enter college information'}
                        </p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Tabs */}
                {initialData && (
                    <div className="flex border-b px-6">
                        <button
                            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'details'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                            onClick={() => setActiveTab('details')}
                        >
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4" />
                                Basic Details
                            </div>
                        </button>
                        <button
                            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'programs'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                            onClick={() => setActiveTab('programs')}
                        >
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-4 h-4" />
                                Programs ({initialData.programs?.length || 0})
                            </div>
                        </button>
                    </div>
                )}

                <div className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'details' ? (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* Image URL */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">College Image URL</label>
                                <div className="relative">
                                    <Image className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        {...register('imageUrl')}
                                        className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                                {errors.imageUrl && (
                                    <p className="text-xs text-destructive flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" /> {errors.imageUrl.message}
                                    </p>
                                )}
                            </div>

                            {/* Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">College Name</label>
                                <input
                                    {...register('name')}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="e.g. IIT Bombay"
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" /> {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Location */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">City</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input
                                            {...register('city')}
                                            className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            placeholder="Mumbai"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">State</label>
                                    <input
                                        {...register('state')}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Maharashtra"
                                    />
                                </div>
                            </div>

                            {/* Fees & Website */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Annual Fees (₹)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                                        <input
                                            type="number"
                                            {...register('fees', { valueAsNumber: true })}
                                            className="flex h-10 w-full rounded-md border border-input bg-background pl-8 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            placeholder="150000"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Website</label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input
                                            {...register('website')}
                                            className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            placeholder="https://iitb.ac.in"
                                        />
                                    </div>
                                    {errors.website && (
                                        <p className="text-xs text-destructive flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" /> {errors.website.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        {...register('phone')}
                                        className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="+91 9876543210"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Description</label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <textarea
                                        {...register('description')}
                                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Enter detailed description about the college..."
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3 sticky bottom-0 bg-background py-2 border-t mt-auto">
                                <Button type="button" variant="outline" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button type="submit" isLoading={mutation.isPending}>
                                    <Save className="w-4 h-4 mr-2" />
                                    {initialData ? 'Update Details' : 'Create College'}
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <div className="space-y-6">
                            {collegeData && (
                                <ProgramList
                                    collegeId={String(collegeData.id)}
                                    programs={collegeData.programs}
                                />
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
