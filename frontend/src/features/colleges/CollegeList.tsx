import React, { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, Sparkles, GraduationCap, Building2, MapPin } from 'lucide-react';
import { collegeService } from '../../services/collegeService';
import { CollegeCard } from './components/CollegeCard';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';

export const CollegeList = () => {
  const [page, setPage] = React.useState(0);
  const [search, setSearch] = React.useState('');
  const [filters, setFilters] = React.useState({
    city: '',
    state: '',
    minFees: '',
    maxFees: '',
  });

  const cardsSectionRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['colleges', page, search, filters],
    queryFn: () => collegeService.getAll({
      page,
      size: 9,
      search,
      ...filters
    }),
  });

  const scrollToCards = () => {
    cardsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />

        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6 border border-white/20">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Discover Premier Institutions
            </div>

            <h1 className="text-4xl lg:text-6xl font-black tracking-tight mb-6 text-white leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent mt-2">
                Campus Match
              </span>
            </h1>

            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Explore thousands of top-rated colleges, compare engineering and medical programs,
              and take the first step towards your dream career.
            </p>

            {/* Search Bar Container */}
            <div className="max-w-3xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200" />
              <div className="relative bg-white rounded-xl shadow-2xl p-2 flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search for colleges, cities, or courses..."
                    className="w-full h-12 pl-12 pr-4 rounded-lg bg-transparent border-none outline-none text-lg text-slate-800 placeholder:text-slate-400"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="h-12 px-6 gap-2 border-slate-200 hover:bg-slate-50 text-slate-700">
                    <SlidersHorizontal className="w-4 h-4" /> Filters
                  </Button>
                  <Button size="lg" className="h-12 px-8 bg-slate-900 text-white hover:bg-slate-800" onClick={scrollToCards}>
                    Search
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 text-white/80">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-400" />
                <span>500+ Colleges</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-400" />
                <span>50+ Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-pink-400" />
                <span>Maharashtra Wide</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section ref={cardsSectionRef} className="py-12 bg-muted/30 flex-1">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-[450px] rounded-2xl bg-white shadow-sm border animate-pulse p-4">
                  <div className="h-48 bg-slate-200 rounded-xl mb-4" />
                  <div className="h-6 w-3/4 bg-slate-200 rounded mb-2" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded mb-4" />
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded" />
                    <div className="h-4 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {data?.content && data.content.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.content.map((college, index) => (
                    <motion.div
                      key={college.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <CollegeCard college={college} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 bg-white rounded-3xl border shadow-sm max-w-2xl mx-auto"
                >
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">No colleges found</h3>
                  <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    We couldn't find any colleges matching your criteria. Try adjusting your filters or search terms.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => { setSearch(''); setFilters({ city: '', state: '', minFees: '', maxFees: '' }); }}
                  >
                    Clear All Filters
                  </Button>
                </motion.div>
              )}

              {/* Pagination */}
              {data && data.totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-16">
                  <Button
                    variant="outline"
                    size="lg"
                    disabled={data.first}
                    onClick={() => setPage(p => p - 1)}
                    className="hover:bg-primary/5"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                  </Button>
                  <div className="flex items-center gap-2">
                    {[...Array(Math.min(5, data.totalPages))].map((_, i) => (
                      <button
                        key={i}
                        className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${i === data.number
                            ? 'bg-primary text-white shadow-lg scale-110'
                            : 'bg-white border hover:bg-slate-50 text-slate-600'
                          }`}
                        onClick={() => setPage(i)}
                      >
                        {i + 1}
                      </button>
                    ))}
                    {data.totalPages > 5 && <span className="text-slate-400">...</span>}
                  </div>
                  <Button
                    variant="outline"
                    size="lg"
                    disabled={data.last}
                    onClick={() => setPage(p => p + 1)}
                    className="hover:bg-primary/5"
                  >
                    Next <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default CollegeList;
