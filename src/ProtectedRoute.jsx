import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Spinner from "./Spinner";

export default function ProtectedRoute({ children, role }) {
  const { user, loading, isAuthenticated } = useAuth();

  // While checking auth, show loading
  if (loading) return <Spinner fullPage label="Vérification…" />;

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Check role if specified
  if (role && user?.role !== role) {
    return <Navigate to="/login" />;
  }

  // All checks passed
  return children;
}
