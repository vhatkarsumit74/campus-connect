import React from 'react';
import {
  Users,
  School,
  FileText,
  MessageSquare,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Button } from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { formatDistanceToNow } from 'date-fns';

const data = [
  { name: 'Mon', users: 4, tickets: 3 },
  { name: 'Tue', users: 12, tickets: 5 },
  { name: 'Wed', users: 18, tickets: 8 },
  { name: 'Thu', users: 27, tickets: 12 },
  { name: 'Fri', users: 45, tickets: 20 },
  { name: 'Sat', users: 68, tickets: 35 },
  { name: 'Sun', users: 34, tickets: 43 },
];

export const AdminDashboard = () => {
  const navigate = useNavigate();

  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const res = await api.get('/admin/dashboard/stats');
      return res.data;
    }
  });

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" /> Export Report
          </Button>
          <Button className="gap-2" onClick={() => navigate('/admin/colleges')}>
            <School className="w-4 h-4" /> Manage Colleges
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: stats?.totalUsers || '...', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%', link: '/admin/users' },
          { label: 'Colleges', value: stats?.totalColleges || '...', icon: School, color: 'text-teal-600', bg: 'bg-teal-50', trend: '+3%', link: '/admin/colleges' },
          { label: 'Active Tickets', value: stats?.activeTickets || '...', icon: MessageSquare, color: 'text-orange-600', bg: 'bg-orange-50', trend: '-5%', link: '/admin/tickets' },
          { label: 'Total Blogs', value: stats?.totalBlogs || '...', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+18%', link: '/admin/blogs' },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => stat.link && navigate(stat.link)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{isLoading ? '...' : stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-card border rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">User Growth</h3>
            <select className="text-sm border rounded-md px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="users" stroke="#0284c7" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
};

const ActivityFeed = () => {
  const { data: activities, isLoading } = useQuery({
    queryKey: ['admin-activity'],
    queryFn: async () => {
      const res = await api.get<DashboardActivity[]>('/admin/dashboard/activity');
      return res.data;
    }
  });

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading activity...</p>;
  if (!activities || activities.length === 0) return <p className="text-sm text-muted-foreground">No recent activity.</p>;

  return (
    <>
      <div className="space-y-6">
        {activities.map((item, i) => (
          <div key={i} className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0 flex items-center justify-center text-xs font-bold uppercase">
              {item.user.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm">
                <span className="font-bold">{item.user}</span> {item.action}{' '}
                <span className="font-medium text-primary">{item.target}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatDistanceToNow(new Date(item.time), { addSuffix: true })}
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
          </div>
        ))}
      </div>
      <Button variant="ghost" className="w-full mt-6 text-sm">View All Activity</Button>
    </>
  );
};

interface DashboardActivity {
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'USER' | 'TICKET' | 'BLOG';
}
