/**
 * ProtectedRoute Component
 * 
 * Redirects unauthenticated users to the login page.
 * Shows a loading state while checking authentication.
 */
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-apex-black">
                <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-apex-red animate-spin" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
