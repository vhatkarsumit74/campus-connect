import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { GraduationCap, Ticket, Search, BookOpen, User, LogOut } from 'lucide-react';
import { Button } from '../components/ui/Button';

const Dashboard = () => {
    const { user, logout } = useAuthStore();

    const quickLinks = [
        { to: '/colleges', icon: GraduationCap, label: 'Browse Colleges', description: 'Explore colleges and programs' },
        { to: '/eligibility', icon: Search, label: 'Find Eligibility', description: 'Check which colleges you qualify for' },
        { to: '/tickets', icon: Ticket, label: 'My Tickets', description: 'View and manage support tickets' },
        { to: '/blogs', icon: BookOpen, label: 'Read Blogs', description: 'Latest news and tips' },
    ];

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30 py-12">
            <div className="container mx-auto px-4">
                {/* Welcome Section */}
                <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'Student'}!</h1>
                            <p className="text-white/80">Manage your college journey from one place.</p>
                        </div>
                        <div className="hidden md:flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                                <User className="w-8 h-8" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {quickLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                <link.icon className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold mb-1">{link.label}</h3>
                            <p className="text-sm text-muted-foreground">{link.description}</p>
                        </Link>
                    ))}
                </div>

                {/* Profile Section */}
                <div className="bg-card border rounded-xl p-6">
                    <h2 className="text-xl font-bold mb-4">Your Profile</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Email</span>
                                <span className="font-medium">{user?.email || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Role</span>
                                <span className="font-medium capitalize">{user?.role?.toLowerCase() || 'Student'}</span>
                            </div>
                        </div>
                        <div className="flex items-end justify-end">
                            <Button
                                variant="outline"
                                onClick={() => { logout(); window.location.href = '/'; }}
                                className="gap-2"
                            >
                                <LogOut className="w-4 h-4" /> Sign Out
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
