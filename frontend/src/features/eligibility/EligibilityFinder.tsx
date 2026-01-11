import React, { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Search, Sparkles, GraduationCap, Target, MapPin, IndianRupee, User, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';
import api from '../../lib/api';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

interface CollegeResult {
  id: number;
  name: string;
  city: string;
  state: string;
  fees: number;
  website: string;
  phone: string;
  imageUrl: string;
}

const eligibilitySchema = z.object({
  exam: z.enum(['CET', 'JEE']),
  year: z.number().min(2020).max(2030),
  percentile: z.number().min(0).max(100).optional(),
});

type EligibilityForm = z.infer<typeof eligibilitySchema>;

export const EligibilityFinder = () => {
  const { user, isAuthenticated } = useAuthStore();
  const [results, setResults] = useState<CollegeResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [useProfileMode, setUseProfileMode] = useState(true);

  // Get user's percentiles from profile (if available)
  const userCetPercentile = user?.cetPercentile || user?.profile?.cetPercentile;
  const userJeePercentile = user?.jeePercentile || user?.profile?.jeePercentile;

  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<EligibilityForm>({
    resolver: zodResolver(eligibilitySchema),
    defaultValues: {
      exam: 'CET',
      year: 2024,
      percentile: undefined,
    }
  });

  const selectedExam = useWatch({ control, name: 'exam' });

  // Check if user has percentile for selected exam
  const hasProfilePercentile = selectedExam === 'CET'
    ? userCetPercentile !== undefined && userCetPercentile !== null
    : userJeePercentile !== undefined && userJeePercentile !== null;

  const currentProfilePercentile = selectedExam === 'CET' ? userCetPercentile : userJeePercentile;

  // Reset to profile mode when exam changes if profile has that percentile
  useEffect(() => {
    if (hasProfilePercentile && isAuthenticated) {
      setUseProfileMode(true);
    } else {
      setUseProfileMode(false);
    }
  }, [selectedExam, hasProfilePercentile, isAuthenticated]);

  const onSubmit = async (data: EligibilityForm) => {
    if (!isAuthenticated) {
      toast.error('Please login to use this feature');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      let response;

      if (useProfileMode && hasProfilePercentile && isAuthenticated) {
        // Use /mine endpoint with user's saved percentile
        response = await api.get<CollegeResult[]>('/eligibility/mine', {
          params: {
            exam: data.exam,
            year: data.year,
          }
        });
      } else {
        // Use regular endpoint with manual percentile
        if (!data.percentile) {
          toast.error('Please enter your percentile');
          setIsLoading(false);
          return;
        }
        response = await api.get<CollegeResult[]>('/eligibility', {
          params: {
            exam: data.exam,
            year: data.year,
            percentile: data.percentile,
          }
        });
      }

      setResults(response.data);
    } catch (error: any) {
      console.error('Error fetching eligible colleges:', error);
      if (error.response?.status === 403 || error.response?.status === 401) {
        toast.error('Please login to use this feature');
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to fetch eligible colleges');
      }
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-bold mb-4">
          <Sparkles className="w-4 h-4" />
          AI-Powered Matching
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Find Your Perfect College</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {isAuthenticated && hasProfilePercentile
            ? "We'll use your saved profile scores to match you with eligible colleges."
            : "Enter your exam scores and we'll match you with colleges where you meet the cutoffs."
          }
        </p>
      </div>

      {/* Profile Percentile Banner */}
      {isAuthenticated && hasProfilePercentile && (
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold">Using your profile data</p>
              <p className="text-sm text-muted-foreground">
                {selectedExam} Percentile: <span className="font-bold text-primary">{currentProfilePercentile}%</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setUseProfileMode(!useProfileMode)}
            className="text-sm font-medium text-primary hover:underline"
          >
            {useProfileMode ? 'Enter manually' : 'Use profile'}
          </button>
        </div>
      )}

      {/* No Profile Warning */}
      {isAuthenticated && !hasProfilePercentile && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-900 dark:text-amber-200">No {selectedExam} percentile in your profile</p>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              <Link to="/profile" className="underline hover:no-underline">Update your profile</Link> to save your scores for quick access.
            </p>
          </div>
        </div>
      )}

      <div className="bg-card border rounded-2xl p-8 shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-primary" /> Select Exam
              </label>
              <select
                {...register('exam')}
                className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
              >
                <option value="CET">MHT-CET</option>
                <option value="JEE">JEE Mains</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Cutoff Year</label>
              <select
                {...register('year', { valueAsNumber: true })}
                className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
              >
                {[2024, 2023, 2022, 2021].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Show percentile input only if not using profile mode */}
            {(!useProfileMode || !hasProfilePercentile || !isAuthenticated) && (
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4 text-secondary" /> Your Percentile
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 98.5"
                  {...register('percentile', { valueAsNumber: true })}
                  className="w-full h-11 rounded-lg border bg-background px-3 focus:ring-2 focus:ring-primary outline-none"
                />
                {errors.percentile && <p className="text-xs text-destructive">{errors.percentile.message}</p>}
              </div>
            )}
          </div>

          <Button type="submit" className="w-full h-12 text-lg font-bold gap-2" isLoading={isLoading}>
            <Search className="w-5 h-5" />
            {useProfileMode && hasProfilePercentile && isAuthenticated
              ? 'Find Colleges Using My Profile'
              : 'Find Eligible Colleges'
            }
          </Button>
        </form>
      </div>

      {/* Results */}
      {hasSearched && (
        <div className="mt-12">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Searching for eligible colleges...</p>
            </div>
          ) : results.length > 0 ? (
            <>
              <h2 className="text-2xl font-bold mb-6">
                Found {results.length} Eligible College{results.length !== 1 ? 's' : ''}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((college) => (
                  <Link
                    to={`/colleges/${college.id}`}
                    key={college.id}
                    className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {college.imageUrl && (
                      <img src={college.imageUrl} alt={college.name} className="w-full h-40 object-cover" />
                    )}
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-2">{college.name}</h3>
                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{college.city}, {college.state}</span>
                      </div>
                      <div className="flex items-center font-semibold text-secondary">
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>{college.fees?.toLocaleString() ?? 'N/A'}/yr</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-3xl bg-muted/30">
              <div className="bg-background w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">No colleges found</h3>
              <p className="text-muted-foreground">No colleges match your criteria. Try adjusting your percentile or exam type.</p>
            </div>
          )}
        </div>
      )}

      {!hasSearched && (
        <div className="mt-16 text-center py-20 border-2 border-dashed rounded-3xl bg-muted/30">
          <div className="bg-background w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold mb-2">No results yet</h3>
          <p className="text-muted-foreground">
            {isAuthenticated && hasProfilePercentile
              ? 'Click the button above to find colleges matching your profile.'
              : 'Enter your details above to see colleges matching your profile.'
            }
          </p>
        </div>
      )}
    </div>
  );
};
