import React from 'react';
import { Link } from 'react-router-dom';
import {
  Search, GraduationCap, ShieldCheck, Zap, ArrowRight, Star,
  BookOpen, Users, Target, MessageCircle, CheckCircle2, MapPin,
  Phone, Mail, Globe, Heart, Award, TrendingUp, Clock, ChevronRight,
  Building2, Sparkles, BadgeCheck, Rocket, HelpCircle, ExternalLink
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

import { useAuthStore } from '../store/authStore';

const Home = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="flex flex-col">
      {/* Hero Section - Premium Design */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-slate-900">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6 border border-white/20">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                #1 College Discovery Platform in Maharashtra
              </div>

              <h1 className="text-4xl lg:text-6xl font-black tracking-tight mb-6 text-white leading-tight">
                Your Path to the
                <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
                  Perfect College
                </span>
                Starts Here
              </h1>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
                Navigate MHT-CET and JEE admissions with AI-powered recommendations.
                Compare 500+ colleges, check real-time eligibility, and make confident decisions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/eligibility">
                  <Button size="lg" className="h-14 px-8 text-lg font-bold gap-2 bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-xl">
                    <Target className="w-5 h-5" /> Check My Eligibility
                  </Button>
                </Link>
                <Link to="/colleges">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold gap-2 text-primary border-white/40 hover:bg-white/10">
                    Explore Colleges <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-8">
                {[
                  { value: '500+', label: 'Colleges' },
                  { value: '50K+', label: 'Students' },
                  { value: '94%', label: 'Success' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-3xl font-black text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Cards Stack */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Main Card */}
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&h=300&fit=crop&q=80"
                    alt="Students studying"
                    className="w-full h-48 object-cover rounded-2xl mb-4"
                  />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold">Find Your Match</p>
                      <p className="text-white/60 text-sm">AI-powered recommendations</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {['Engineering', 'Medical', 'Arts', 'Commerce'].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Floating Mini Cards */}
                <motion.div
                  className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Eligible for</p>
                      <p className="font-bold text-sm">12 Colleges</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-6 bg-white rounded-2xl p-4 shadow-xl border"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                      <Star className="w-4 h-4 text-yellow-600 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Rated</p>
                      <p className="font-bold text-sm">4.9/5 Stars</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 bg-muted/50 border-y">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider font-medium">
            Trusted by students from top institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {['VJTI Mumbai', 'COEP Pune', 'ICT Mumbai', 'SPIT Mumbai', 'DJ Sanghvi', 'KJ Somaiya'].map((name, i) => (
              <div key={i} className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-5 h-5" />
                <span className="font-semibold">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Visual Timeline */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
              <Rocket className="w-4 h-4" /> Simple Process
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Find Your College in <span className="text-primary">4 Easy Steps</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process makes college discovery effortless
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full" />

            {[
              {
                step: '1',
                title: 'Create Profile',
                desc: 'Sign up and add your academic scores',
                icon: Users,
                color: 'from-blue-500 to-indigo-600'
              },
              {
                step: '2',
                title: 'Enter Scores',
                desc: 'Add CET/JEE percentile & 12th marks',
                icon: Target,
                color: 'from-emerald-500 to-teal-600'
              },
              {
                step: '3',
                title: 'Get Matches',
                desc: 'AI finds colleges you qualify for',
                icon: Sparkles,
                color: 'from-orange-500 to-red-500'
              },
              {
                step: '4',
                title: 'Apply & Track',
                desc: 'Save favorites and track applications',
                icon: Rocket,
                color: 'from-purple-500 to-pink-600'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                className="relative z-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className={`w-32 h-32 mx-auto rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-xl relative`}>
                  <item.icon className="w-14 h-14 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-4 border-primary flex items-center justify-center font-black text-primary text-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-center">{item.title}</h3>
                <p className="text-muted-foreground text-center text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={isAuthenticated ? "/eligibility" : "/register"}>
              <Button size="lg" className="gap-2 font-bold">
                {isAuthenticated ? "Check Eligibility Now" : "Get Started Now"} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful tools designed to make your college search smarter and faster
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Large Feature Card */}
            <motion.div
              className="md:col-span-2 lg:row-span-2 bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 text-white relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
              <Zap className="w-16 h-16 mb-6 opacity-90" />
              <h3 className="text-3xl font-black mb-4">AI Eligibility Engine</h3>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                Our smart algorithm analyzes your percentile against 10 years of cutoff data
                to show you colleges where you have the best admission chances.
              </p>
              <Link to="/eligibility" className="inline-flex items-center gap-2 font-bold hover:gap-3 transition-all">
                Try It Free <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Small Feature Cards */}
            {[
              { icon: ShieldCheck, title: 'Verified Data', desc: 'All info verified by experts', color: 'bg-emerald-500' },
              { icon: Heart, title: 'Save & Compare', desc: 'Bookmark favorites', color: 'bg-pink-500' },
              { icon: Phone, title: 'Direct Contact', desc: 'College helpline numbers', color: 'bg-blue-500' },
              { icon: BookOpen, title: 'Resources', desc: 'Blogs & guides', color: 'bg-orange-500' },
              { icon: MessageCircle, title: 'Support', desc: '24/7 expert help', color: 'bg-purple-500' },
              { icon: TrendingUp, title: 'Live Updates', desc: 'Real-time cutoffs', color: 'bg-cyan-500' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="bg-card p-6 rounded-2xl border hover:shadow-lg transition-all hover:-translate-y-1 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with Cards */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" /> Student Stories
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-4">
              Loved by <span className="text-primary">50,000+</span> Students
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                college: 'VJTI Mumbai • CSE',
                text: 'ConnectCampus showed me colleges I never knew I qualified for! Got into my dream college with 85 percentile.',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80',
                rating: 5,
                percentile: '85%ile CET'
              },
              {
                name: 'Rahul Patil',
                college: 'COEP Pune • Mechanical',
                text: 'The cutoff predictions were spot on. Saved months of confusion during admissions. Highly recommended!',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80',
                rating: 5,
                percentile: '92%ile CET'
              },
              {
                name: 'Anjali Deshmukh',
                college: 'SPIT Mumbai • IT',
                text: 'Support team helped me understand lateral entry options. The blog articles were super helpful too!',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80',
                rating: 5,
                percentile: '78%ile CET'
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                className="bg-card p-8 rounded-3xl border shadow-sm hover:shadow-xl transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-lg mb-6">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                    />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.college}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {testimonial.percentile}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about ConnectCampus</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Is ConnectCampus completely free?',
                a: 'Yes! ConnectCampus is 100% free for students. Browse colleges, check eligibility, and access all features without any charges.'
              },
              {
                q: 'How accurate are the eligibility predictions?',
                a: 'Our AI analyzes 10+ years of historical cutoff data with 94% accuracy. However, actual cutoffs may vary slightly each year.'
              },
              {
                q: 'Which exams are supported?',
                a: 'We currently support MHT-CET and JEE Main for engineering admissions in Maharashtra. More exams coming soon!'
              },
              {
                q: 'Can I save and compare colleges?',
                a: 'Absolutely! Create a free account to bookmark colleges, compare them side-by-side, and track your applications.'
              }
            ].map((faq, i) => (
              <motion.div
                key={i}
                className="bg-card p-6 rounded-2xl border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">{faq.q}</h4>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-primary to-secondary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Ready to Find Your
                <span className="block text-yellow-400">Dream College?</span>
              </h2>
              <p className="text-xl text-white/80 mb-10">
                Join 50,000+ students who discovered their perfect college match
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to={isAuthenticated ? "/dashboard" : "/register"}>
                  <Button size="lg" className="h-16 px-10 text-xl font-bold gap-2 bg-white text-primary hover:bg-white/90 shadow-2xl">
                    <Sparkles className="w-6 h-6" /> {isAuthenticated ? "Go to Dashboard" : "Start Free Now"}
                  </Button>
                </Link>
                <Link to="/eligibility">
                  <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold text-primary border-white/30 hover:bg-white/10">
                    Check Eligibility
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
