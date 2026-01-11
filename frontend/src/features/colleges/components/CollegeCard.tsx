import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, IndianRupee, Bookmark } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { College } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../../store/authStore';
import { toast } from 'sonner';
import api from '../../../lib/api';

interface CollegeCardProps {
  college: College;
  isBookmarked?: boolean;
}

export const CollegeCard: React.FC<CollegeCardProps> = ({ college, isBookmarked = false }) => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const [bookmarked, setBookmarked] = React.useState(isBookmarked);

  const bookmarkMutation = useMutation({
    mutationFn: async () => {
      if (bookmarked) {
        await api.delete(`/bookmarks/${college.id}`);
      } else {
        await api.post(`/bookmarks/${college.id}`);
      }
    },
    onSuccess: () => {
      setBookmarked(!bookmarked);
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
      toast.success(bookmarked ? 'Removed from bookmarks' : 'Added to bookmarks');
    },
    onError: () => {
      toast.error('Failed to update bookmark');
    },
  });

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error('Please login to bookmark colleges');
      return;
    }
    bookmarkMutation.mutate();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-card border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 h-full flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={college.imageUrl || 'https://images.unsplash.com/photo-1562774053-701939374585?w=800'}
          alt={college.name}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

        <button
          onClick={handleBookmark}
          disabled={bookmarkMutation.isPending}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${bookmarked
            ? 'bg-white text-pink-500 shadow-lg'
            : 'bg-black/20 text-white hover:bg-white hover:text-pink-500'
            }`}
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-4 left-4 right-4">
          <span className="px-2.5 py-1 bg-white/90 text-slate-900 text-[10px] font-bold rounded-md backdrop-blur-sm tracking-wider uppercase mb-2 inline-block shadow-sm">
            Top Rated
          </span>
          <h3 className="font-bold text-xl leading-tight text-white mb-1 drop-shadow-md">
            {college.name}
          </h3>
          <div className="flex items-center gap-1.5 text-white/90 text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>{college.city}, {college.state}</span>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="space-y-1 p-3 rounded-xl bg-muted/50">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Avg Fees</p>
            <div className="flex items-center font-bold text-secondary text-lg">
              <IndianRupee className="w-4 h-4" />
              <span>{college.fees?.toLocaleString() ?? 'N/A'}<span className="text-xs text-muted-foreground font-normal">/yr</span></span>
            </div>
          </div>
          <div className="space-y-1 p-3 rounded-xl bg-muted/50">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Programs</p>
            <p className="font-bold text-lg">{college.programs?.length ?? 0} <span className="text-xs text-muted-foreground font-normal">Courses</span></p>
          </div>
        </div>

        <div className="mt-auto flex gap-3">
          <Link to={`/colleges/${college.id}`} className="flex-1">
            <Button variant="outline" className="w-full h-11 font-semibold rounded-xl hover:bg-slate-50 border-slate-200">View Details</Button>
          </Link>
          <Button className="flex-1 h-11 font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10">Apply Now</Button>
        </div>
      </div>
    </motion.div>
  );
};
