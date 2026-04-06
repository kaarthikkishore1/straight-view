import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { JobsProvider } from './context/JobsContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import MouseGlow from './components/MouseGlow';
import ChatBot from './components/ChatBot';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import FindWork from './pages/FindWork';
import FindFreelancers from './pages/FindFreelancers';
import PostJob from './pages/PostJob';
import Messages from './pages/Messages';
import ServicesPage from './pages/Services';
import Pricing from './pages/Pricing';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Profile from './pages/Profile';

// Route guard for admin-only pages
function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}

// Route guard for authenticated users
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AppLayout() {
  const location = useLocation();
  const noFooterPages = ['/messages', '/login', '/admin'];
  const noNavPages = ['/login'];
  const showFooter = !noFooterPages.includes(location.pathname);
  const showNav = !noNavPages.includes(location.pathname);

  return (
    <>
      {showNav && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/find-work" element={<FindWork />} />
          <Route path="/find-freelancers" element={<FindFreelancers />} />
          <Route path="/post-job" element={<AdminRoute><PostJob /></AdminRoute>} />
          <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {showFooter && <Footer />}
      <ChatBot />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <AuthProvider>
        <JobsProvider>
          {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
          <ParticleBackground />
          <MouseGlow />
          <Router>
            <AppLayout />
          </Router>
        </JobsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
