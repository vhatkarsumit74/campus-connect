import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Search, User, LogOut, Bookmark, Ticket, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Connect<span className="text-primary">Campus</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/colleges" className="text-sm font-medium hover:text-primary transition-colors">Colleges</Link>
          <Link to="/eligibility" className="text-sm font-medium hover:text-primary transition-colors">Eligibility</Link>
          <Link to="/blogs" className="text-sm font-medium hover:text-primary transition-colors">Blogs</Link>
          
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <div className="h-8 w-[1px] bg-border" />
              <div className="relative group">
                <button className="flex items-center gap-2 p-1 rounded-full hover:bg-muted transition-colors">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white font-medium">
                    {user?.name.charAt(0)}
                  </div>
                </button>
                
                <div className="absolute right-0 mt-2 w-56 bg-card border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                  <div className="p-4 border-b">
                    <p className="text-sm font-semibold">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <div className="p-2">
                    <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link to="/profile" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors">
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <Link to="/bookmarks" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors">
                      <Bookmark className="w-4 h-4" /> Bookmarks
                    </Link>
                    <Link to="/tickets" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors">
                      <Ticket className="w-4 h-4" /> Support
                    </Link>
                    {user?.role === 'ADMIN' && (
                      <Link to="/admin" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-primary/10 text-primary font-medium transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Admin Panel
                      </Link>
                    )}
                  </div>
                  <div className="p-2 border-t">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4 animate-in slide-in-from-top">
          <Link to="/colleges" className="block text-lg font-medium">Colleges</Link>
          <Link to="/eligibility" className="block text-lg font-medium">Eligibility</Link>
          <Link to="/blogs" className="block text-lg font-medium">Blogs</Link>
          {!isAuthenticated && (
            <div className="grid grid-cols-2 gap-4 pt-4">
              <Link to="/login"><Button variant="outline" className="w-full">Login</Button></Link>
              <Link to="/register"><Button className="w-full">Register</Button></Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
