import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, BookOpen, Clock, GraduationCap, Trophy } from 'lucide-react';
import api from '../../../lib/api';
import { Button } from '../../../components/ui/Button';
import { toast } from 'sonner';
import { College, Program } from '../../../types';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '../../../components/ui/Modal';
import { CutoffList } from './CutoffList';

const programSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    degree: z.string().min(2, 'Degree is required'),
    durationYears: z.number().min(1, 'Duration must be at least 1 year').max(6, 'Duration max 6 years'),
});

type ProgramForm = z.infer<typeof programSchema>;

interface ProgramListProps {
    collegeId: string;
    programs?: Program[];
}

const PREDEFINED_PROGRAMS = [
    { name: 'Computer Science & Engineering', degree: 'B.Tech', duration: 4 },
    { name: 'Information Technology', degree: 'B.Tech', duration: 4 },
    { name: 'Mechanical Engineering', degree: 'B.Tech', duration: 4 },
    { name: 'Civil Engineering', degree: 'B.Tech', duration: 4 },
    { name: 'Electronics & Telecommunication', degree: 'B.Tech', duration: 4 },
    { name: 'Electrical Engineering', degree: 'B.Tech', duration: 4 },
    { name: 'Artificial Intelligence & DS', degree: 'B.Tech', duration: 4 },
];

export const ProgramList = ({ collegeId, programs }: ProgramListProps) => {
    const queryClient = useQueryClient();
    const [isAdding, setIsAdding] = React.useState(false);
    const [selectedProgram, setSelectedProgram] = React.useState<Program | null>(null);

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<ProgramForm>({
        resolver: zodResolver(programSchema),
        defaultValues: {
            name: '',
            degree: 'B.Tech',
            durationYears: 4
        }
    });

    const addMutation = useMutation({
        mutationFn: async (data: ProgramForm) => {
            await api.post(`/admin/colleges/${collegeId}/programs`, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
            toast.success('Program added successfully');
            setIsAdding(false);
            reset();
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || 'Failed to add program');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (programId: number) => {
            await api.delete(`/admin/colleges/programs/${programId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
            toast.success('Program deleted');
        },
        onError: (error: any) => {
            toast.error('Failed to delete program');
        }
    });

    const handlePresetSelect = (preset: typeof PREDEFINED_PROGRAMS[0]) => {
        setValue('name', preset.name);
        setValue('degree', preset.degree);
        setValue('durationYears', preset.duration);
    };

    const onSubmit = (data: ProgramForm) => {
        addMutation.mutate(data);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Programs Offered
                </h3>
                <Button size="sm" onClick={() => setIsAdding(!isAdding)} variant={isAdding ? "secondary" : "primary"}>
                    {isAdding ? 'Cancel' : 'Add Program'}
                </Button>
            </div>

            {isAdding && (
                <div className="bg-muted/30 p-4 rounded-lg border space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="flex gap-2 flex-wrap mb-4">
                        <span className="text-xs font-medium text-muted-foreground w-full">Quick Select:</span>
                        {PREDEFINED_PROGRAMS.map((p) => (
                            <button
                                key={p.name}
                                type="button"
                                onClick={() => handlePresetSelect(p)}
                                className="text-xs bg-background border px-2 py-1 rounded hover:bg-muted transition-colors"
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-1">
                                <input
                                    {...register('name')}
                                    placeholder="Program Name (e.g. CSE)"
                                    className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                                />
                                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-1">
                                <input
                                    {...register('degree')}
                                    placeholder="Degree (e.g. B.Tech)"
                                    className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                                />
                                {errors.degree && <p className="text-xs text-destructive">{errors.degree.message}</p>}
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="number"
                                    {...register('durationYears', { valueAsNumber: true })}
                                    placeholder="Years"
                                    className="w-full h-9 rounded-md border bg-background px-3 text-sm"
                                />
                                {errors.durationYears && <p className="text-xs text-destructive">{errors.durationYears.message}</p>}
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button type="submit" size="sm" isLoading={addMutation.isPending}>
                                Save Program
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="space-y-3">
                {!programs || programs.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                        No programs added yet.
                    </div>
                ) : (
                    programs.map((program) => (
                        <div key={program.id} className="flex items-center justify-between p-3 bg-card border rounded-lg shadow-sm">
                            <div>
                                <p className="font-medium text-sm">{program.name}</p>
                                <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <GraduationCap className="w-3 h-3" /> {program.degree}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {program.durationYears} Years
                                    </span>
                                    {program.cutoffs && program.cutoffs.length > 0 && (
                                        <span className="flex items-center gap-1 text-primary">
                                            <Trophy className="w-3 h-3" /> {program.cutoffs.length} Cutoffs
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs"
                                    onClick={() => setSelectedProgram(program)}
                                >
                                    Cutoffs
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => {
                                        if (confirm('Delete this program?')) deleteMutation.mutate(program.id);
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Cutoff Modal */}
            <Modal
                isOpen={!!selectedProgram}
                onClose={() => setSelectedProgram(null)}
                title={`Manage Cutoffs - ${selectedProgram?.name}`}
            >
                {selectedProgram && (
                    <CutoffList
                        programId={selectedProgram.id}
                        cutoffs={selectedProgram.cutoffs || []}
                        collegeId={collegeId}
                    />
                )}
            </Modal>
        </div>
    );
};
