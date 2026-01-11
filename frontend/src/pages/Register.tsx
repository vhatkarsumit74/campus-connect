import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services/authService';
import { toast } from 'sonner';

const registerSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

const Register = () => {
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [isLoading, setIsLoading] = React.useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterForm) => {
        setIsLoading(true);
        try {
            const { user, token } = await authService.register({
                email: data.email,
                password: data.password,
                firstName: data.firstName,
                lastName: data.lastName,
            });

            setAuth(user, token);
            toast.success(`Welcome to ConnectCampus, ${user.name}!`);
            navigate('/dashboard');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-muted/30">
            <div className="w-full max-w-md">
                <div className="bg-card border rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-8 bg-secondary text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <GraduationCap className="w-64 h-64 -ml-20 -mt-10 rotate-12" />
                        </div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <GraduationCap className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold">Create Account</h1>
                            <p className="text-secondary-foreground/80 text-sm mt-1">Join ConnectCampus today</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold flex items-center gap-2">
                                    <User className="w-4 h-4 text-primary" /> First Name
                                </label>
                                <input
                                    {...register('firstName')}
                                    type="text"
                                    className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="John"
                                />
                                {errors.firstName && <p className="text-xs text-destructive font-medium">{errors.firstName.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold flex items-center gap-2">
                                    <User className="w-4 h-4 text-primary" /> Last Name
                                </label>
                                <input
                                    {...register('lastName')}
                                    type="text"
                                    className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="Doe"
                                />
                                {errors.lastName && <p className="text-xs text-destructive font-medium">{errors.lastName.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Mail className="w-4 h-4 text-primary" /> Email Address
                            </label>
                            <input
                                {...register('email')}
                                type="email"
                                className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="name@example.com"
                            />
                            {errors.email && <p className="text-xs text-destructive font-medium">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Lock className="w-4 h-4 text-secondary" /> Password
                            </label>
                            <input
                                {...register('password')}
                                type="password"
                                className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-xs text-destructive font-medium">{errors.password.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Lock className="w-4 h-4 text-secondary" /> Confirm Password
                            </label>
                            <input
                                {...register('confirmPassword')}
                                type="password"
                                className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                            {errors.confirmPassword && <p className="text-xs text-destructive font-medium">{errors.confirmPassword.message}</p>}
                        </div>

                        <Button type="submit" className="w-full h-12 text-lg font-bold gap-2" isLoading={isLoading}>
                            Create Account <ArrowRight className="w-5 h-5" />
                        </Button>

                        <div className="text-center pt-2">
                            <p className="text-sm text-muted-foreground">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary font-bold hover:underline">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
