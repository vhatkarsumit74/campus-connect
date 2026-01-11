import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, GraduationCap, Save, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';
import api from '../lib/api';

const profileSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    age: z.number().optional(),
    marks12th: z.number().min(0).max(100).optional(),
    cetPercentile: z.number().min(0).max(100).optional(),
    jeePercentile: z.number().min(0).max(100).optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

const Profile = () => {
    const { user, updateUser } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            firstName: user?.name?.split(' ')[0] || '',
            lastName: user?.name?.split(' ').slice(1).join(' ') || '',
            marks12th: user?.marks12th || user?.profile?.marks12th || undefined,
            cetPercentile: user?.cetPercentile || user?.profile?.cetPercentile || undefined,
            jeePercentile: user?.jeePercentile || user?.profile?.jeePercentile || undefined,
        }
    });

    const onSubmit = async (data: ProfileForm) => {
        setIsLoading(true);
        try {
            const response = await api.put('/me', data);
            // Transform backend response to match frontend User type
            const profileData = response.data;
            const updatedUser = {
                id: profileData.id,
                email: profileData.email,
                name: `${profileData.firstName || ''} ${profileData.lastName || ''}`.trim(),
                role: profileData.role,
                cetPercentile: profileData.cetPercentile,
                jeePercentile: profileData.jeePercentile,
                marks12th: profileData.marks12th,
            };
            updateUser(updatedUser);
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error('Failed to update profile');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30 py-12">
            <div className="container mx-auto px-4 max-w-2xl">
                <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>

                <div className="bg-card border rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Edit Profile</h1>
                            <p className="text-muted-foreground">Update your personal information</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Name Fields */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">First Name</label>
                                <input
                                    {...register('firstName')}
                                    className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="John"
                                />
                                {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Last Name</label>
                                <input
                                    {...register('lastName')}
                                    className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="Doe"
                                />
                                {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
                            </div>
                        </div>

                        {/* Email (readonly) */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Mail className="w-4 h-4" /> Email
                            </label>
                            <input
                                value={user?.email || ''}
                                disabled
                                className="w-full h-11 rounded-lg border bg-muted px-3 text-muted-foreground cursor-not-allowed"
                            />
                        </div>

                        {/* Academic Info */}
                        <div className="border-t pt-6">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-secondary" /> Academic Information
                            </h3>
                            <div className="grid sm:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">12th Marks (%)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        {...register('marks12th', { valueAsNumber: true })}
                                        className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="85.5"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">CET Percentile</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        {...register('cetPercentile', { valueAsNumber: true })}
                                        className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="95.5"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">JEE Percentile</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        {...register('jeePercentile', { valueAsNumber: true })}
                                        className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="92.0"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                            <Button type="submit" className="w-full gap-2" isLoading={isLoading}>
                                <Save className="w-4 h-4" /> Save Changes
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
