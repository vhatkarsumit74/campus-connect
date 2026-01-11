import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Search,
  MoreVertical,
  UserCheck,
  UserX,
  Shield,
  GraduationCap,
  Mail,
  Calendar
} from 'lucide-react';
import api from '../../lib/api';
import { User, PageResponse } from '../../types';
import { Button } from '../../components/ui/Button';

export const UserManagement = () => {
  const [page, setPage] = React.useState(0);
  const [search, setSearch] = React.useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page, search],
    queryFn: async () => {
      const { data } = await api.get<PageResponse<User>>('/admin/users', {
        params: { page, size: 10, search }
      });
      return data;
    }
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage student profiles and administrative access.</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full h-10 pl-10 pr-4 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted/50 border-b">
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">User</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Role</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Academic Info</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="p-8 bg-muted/10" />
                </tr>
              ))
            ) : (
              data?.content.map((user) => (
                <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.firstName ? user.firstName.charAt(0) : user.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-sm">
                          {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.name}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold ${user.role === 'ADMIN' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                      {user.role === 'ADMIN' ? <Shield className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
                      {user.role}
                    </div>
                  </td>
                  <td className="p-4">
                    {user.profile ? (
                      <div className="space-y-1">
                        <p className="text-xs font-medium">CET: <span className="text-primary">{user.profile.cetPercentile}%</span></p>
                        <p className="text-xs font-medium">JEE: <span className="text-secondary">{user.profile.jeePercentile}%</span></p>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">Profile incomplete</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600">
                      <UserCheck className="w-3 h-3" /> Active
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
