import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, Trophy, Calendar, Hash } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import api from '../../../lib/api';
import { Button } from '../../../components/ui/Button';
import { Program, Cutoff } from '../../../types';

interface CutoffListProps {
    programId: number;
    cutoffs: Cutoff[];
    collegeId: string | number;
}

const cutoffSchema = z.object({
    exam: z.enum(['CET', 'JEE']),
    year: z.number().int().min(2000).max(new Date().getFullYear() + 1),
    percentileCutoff: z.number().min(0).max(100),
});

type CutoffForm = z.infer<typeof cutoffSchema>;

export const CutoffList = ({ programId, cutoffs, collegeId }: CutoffListProps) => {
    const queryClient = useQueryClient();
    const [isAdding, setIsAdding] = React.useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm<CutoffForm>({
        resolver: zodResolver(cutoffSchema),
        defaultValues: {
            exam: 'CET',
            year: new Date().getFullYear(),
            percentileCutoff: 0
        }
    });

    const addMutation = useMutation({
        mutationFn: async (data: CutoffForm) => {
            await api.post(`/admin/colleges/programs/${programId}/cutoffs`, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
            queryClient.invalidateQueries({ queryKey: ['college', String(collegeId)] });
            toast.success('Cutoff added');
            setIsAdding(false);
            reset();
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || 'Failed to add cutoff');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (cutoffId: number) => {
            await api.delete(`/admin/colleges/cutoffs/${cutoffId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-colleges'] });
            queryClient.invalidateQueries({ queryKey: ['college', String(collegeId)] });
            toast.success('Cutoff deleted');
        },
        onError: (error: any) => {
            toast.error('Failed to delete cutoff');
        }
    });

    const onSubmit = (data: CutoffForm) => {
        addMutation.mutate(data);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Cutoffs</h4>
                <Button size="sm" variant="ghost" onClick={() => setIsAdding(!isAdding)}>
                    <Plus className="w-3 h-3 mr-1" /> Add
                </Button>
            </div>

            {isAdding && (
                <div className="bg-muted/50 p-3 rounded-md mb-3 border">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <select {...register('exam')} className="w-full h-8 text-xs rounded border bg-background px-2">
                                    <option value="CET">MHT CET</option>
                                    <option value="JEE">JEE Mains</option>
                                </select>
                            </div>
                            <div>
                                <input
                                    type="number"
                                    {...register('year', { valueAsNumber: true })}
                                    placeholder="Year"
                                    className="w-full h-8 text-xs rounded border bg-background px-2"
                                />
                                {errors.year && <p className="text-[10px] text-destructive">{errors.year.message}</p>}
                            </div>
                            <div>
                                <input
                                    type="number"
                                    step="0.01"
                                    {...register('percentileCutoff', { valueAsNumber: true })}
                                    placeholder="Percentile"
                                    className="w-full h-8 text-xs rounded border bg-background px-2"
                                />
                                {errors.percentileCutoff && <p className="text-[10px] text-destructive">{errors.percentileCutoff.message}</p>}
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button type="submit" size="sm" className="h-7 text-xs" isLoading={addMutation.isPending}>Save</Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="space-y-2">
                {cutoffs && cutoffs.length > 0 ? (
                    <div className="border rounded-md overflow-hidden text-xs">
                        <div className="grid grid-cols-4 bg-muted/50 p-2 font-medium">
                            <div>Exam</div>
                            <div>Year</div>
                            <div>Percentile</div>
                            <div className="text-right">Action</div>
                        </div>
                        <div className="divide-y">
                            {cutoffs.map(c => (
                                <div key={c.id} className="grid grid-cols-4 p-2 items-center">
                                    <div className="font-semibold">{c.exam === 'CET' ? 'MHT CET' : 'JEE Mains'}</div>
                                    <div className="text-muted-foreground">{c.year}</div>
                                    <div className="font-medium text-primary">{c.percentileCutoff}%</div>
                                    <div className="text-right">
                                        <button
                                            onClick={() => deleteMutation.mutate(c.id)}
                                            className="text-destructive hover:bg-destructive/10 p-1 rounded"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-xs text-muted-foreground text-center py-2">No cutoffs added yet.</p>
                )}
            </div>
        </div>
    );
};
