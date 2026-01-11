import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, MapPin, Globe, Mail, Phone, GraduationCap, BookOpen } from 'lucide-react';
import { collegeService } from '../services/collegeService';
import { Button } from '../components/ui/Button';

const CollegeDetail = () => {
    const { slug } = useParams<{ slug: string }>();

    const { data: college, isLoading, error } = useQuery({
        queryKey: ['college', slug],
        queryFn: () => collegeService.getById(slug!),
        enabled: !!slug,
    });

    if (isLoading) {
        return (
            <div className="h-[calc(100vh-64px)] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-sm font-medium text-muted-foreground">Loading college details...</p>
                </div>
            </div>
        );
    }

    if (error || !college) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-destructive mb-4">College Not Found</h2>
                <p className="text-muted-foreground mb-6">The college you're looking for doesn't exist or has been removed.</p>
                <Link to="/colleges">
                    <Button variant="outline" className="gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Colleges
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-64px)] bg-muted/30">
            {/* Hero Section */}
            <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary via-primary/90 to-secondary">
                <div className="absolute inset-0 bg-black/20"></div>
                {college.imageUrl && (
                    <img
                        src={college.imageUrl}
                        alt={college.name}
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30"
                    />
                )}
                <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-8 relative z-10">
                    <Link to="/colleges" className="text-white/80 hover:text-white inline-flex items-center gap-2 mb-4 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" /> Back to Colleges
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{college.name}</h1>
                    <div className="flex items-center gap-2 text-white/80">
                        <MapPin className="w-4 h-4" />
                        <span>{college.city}, {college.state}</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About */}
                        <div className="bg-card border rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-primary" /> About
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {college.description || 'No description available.'}
                            </p>
                        </div>

                        {/* Programs */}
                        {college.programs && college.programs.length > 0 && (
                            <div className="bg-card border rounded-xl p-6">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5 text-secondary" /> Programs Offered
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {college.programs.map((program) => (
                                        <div key={program.id} className="p-4 bg-muted/50 rounded-lg border">
                                            <h3 className="font-semibold">{program.name}</h3>
                                            <p className="text-sm text-muted-foreground">{program.degree} • {program.durationYears} Years</p>
                                            {program.cutoffs && program.cutoffs.length > 0 && (
                                                <div className="mt-4">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Admission Cutoffs</h4>
                                                    <div className="border rounded-lg overflow-hidden bg-card">
                                                        <table className="w-full text-sm">
                                                            <thead className="bg-muted/50 text-muted-foreground font-medium text-xs uppercase">
                                                                <tr>
                                                                    <th className="px-4 py-2 text-left">Year</th>
                                                                    <th className="px-4 py-2 text-left">Exam</th>
                                                                    <th className="px-4 py-2 text-right">Percentile</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="divide-y">
                                                                {[...program.cutoffs]
                                                                    .sort((a, b) => b.year - a.year || a.exam.localeCompare(b.exam))
                                                                    .map((cutoff, idx) => (
                                                                        <tr key={idx} className="hover:bg-muted/10 transition-colors">
                                                                            <td className="px-4 py-2 font-medium text-foreground">{cutoff.year}</td>
                                                                            <td className="px-4 py-2">
                                                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${cutoff.exam === 'CET'
                                                                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                                                                                        : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                                                                                    }`}>
                                                                                    {cutoff.exam}
                                                                                </span>
                                                                            </td>
                                                                            <td className="px-4 py-2 text-right font-bold text-primary">
                                                                                {cutoff.percentileCutoff > 0 ? `${cutoff.percentileCutoff}%` : 'N/A'}
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Info */}
                        <div className="bg-card border rounded-xl p-6">
                            <h3 className="font-bold mb-4">Quick Info</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-muted-foreground">Fees</span>
                                    <span className="font-bold text-primary">₹{college.fees?.toLocaleString() || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-b">
                                    <span className="text-muted-foreground">Location</span>
                                    <span className="font-medium">{college.city}</span>
                                </div>
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-muted-foreground">State</span>
                                    <span className="font-medium">{college.state}</span>
                                </div>
                            </div>
                        </div>

                        {/* Contact */}
                        <div className="bg-card border rounded-xl p-6">
                            <h3 className="font-bold mb-4">Contact</h3>
                            <div className="space-y-3">
                                {college.website && (
                                    <a
                                        href={college.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 text-sm text-primary hover:underline"
                                    >
                                        <Globe className="w-4 h-4" /> Visit Website
                                    </a>
                                )}
                                {college.contactEmail && (
                                    <a
                                        href={`mailto:${college.contactEmail}`}
                                        className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
                                    >
                                        <Mail className="w-4 h-4" /> {college.contactEmail}
                                    </a>
                                )}
                                {college.contactPhone && (
                                    <a
                                        href={`tel:${college.contactPhone}`}
                                        className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground"
                                    >
                                        <Phone className="w-4 h-4" /> {college.contactPhone}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollegeDetail;
