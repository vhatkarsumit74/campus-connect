import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { useAuthStore } from './store/authStore';

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./features/auth/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const CollegeList = React.lazy(() => import('./features/colleges/CollegeList'));
const CollegeDetail = React.lazy(() => import('./pages/CollegeDetail'));
const EligibilityFinder = React.lazy(() => import('./features/eligibility/EligibilityFinder').then(m => ({ default: m.EligibilityFinder })));
const AdminDashboard = React.lazy(() => import('./features/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const UserManagement = React.lazy(() => import('./features/admin/UserManagement').then(m => ({ default: m.UserManagement })));
const CollegeManagement = React.lazy(() => import('./features/admin/CollegeManagement').then(m => ({ default: m.CollegeManagement })));
const BlogManagement = React.lazy(() => import('./features/admin/BlogManagement').then(m => ({ default: m.BlogManagement })));
const TicketSystem = React.lazy(() => import('./features/tickets/TicketSystem').then(m => ({ default: m.TicketSystem })));
const AdminTicketList = React.lazy(() => import('./features/admin/AdminTicketList').then(m => ({ default: m.AdminTicketList })));
const AdminTicketDetail = React.lazy(() => import('./features/admin/AdminTicketDetail').then(m => ({ default: m.AdminTicketDetail })));
const BlogList = React.lazy(() => import('./pages/BlogList'));
const BlogDetail = React.lazy(() => import('./pages/BlogDetail'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Profile = React.lazy(() => import('./pages/Profile'));
const Bookmarks = React.lazy(() => import('./pages/Bookmarks'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: 'STUDENT' | 'ADMIN' }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to="/" />;

  return <>{children}</>;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background flex flex-col">
          <Navbar />
          <main className="flex-1">
            <React.Suspense fallback={
              <div className="h-[calc(100vh-64px)] w-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                  <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading ConnectCampus...</p>
                </div>
              </div>
            }>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/colleges" element={<CollegeList />} />
                <Route path="/colleges/:slug" element={<CollegeDetail />} />
                <Route path="/eligibility" element={<EligibilityFinder />} />
                <Route path="/blogs" element={<BlogList />} />
                <Route path="/blogs/:slug" element={<BlogDetail />} />
                <Route path="/tickets" element={<ProtectedRoute><TicketSystem /></ProtectedRoute>} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/bookmarks" element={<ProtectedRoute><Bookmarks /></ProtectedRoute>} />

                {/* Admin Routes */}
                <Route path="/admin" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/users" element={
                  <ProtectedRoute role="ADMIN">
                    <UserManagement />
                  </ProtectedRoute>
                } />
                <Route path="/admin/colleges" element={
                  <ProtectedRoute role="ADMIN">
                    <CollegeManagement />
                  </ProtectedRoute>
                } />


                <Route path="/admin/blogs" element={
                  <ProtectedRoute role="ADMIN">
                    <BlogManagement />
                  </ProtectedRoute>
                } />
                <Route path="/admin/tickets" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminTicketList />
                  </ProtectedRoute>
                } />
                <Route path="/admin/tickets/:id" element={
                  <ProtectedRoute role="ADMIN">
                    <AdminTicketDetail />
                  </ProtectedRoute>
                } />
              </Routes>
            </React.Suspense>
          </main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
