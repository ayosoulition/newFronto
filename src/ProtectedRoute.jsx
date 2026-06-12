import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Spinner from "./Spinner";

const ROLE_HOME = { admin: "/admin", serveur: "/serveur", caisse: "/caisse" };

export default function ProtectedRoute({ children, role }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <Spinner fullPage label="Vérification…" />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (role && user?.role !== role) {
    return <Navigate to={ROLE_HOME[user.role] || "/home"} replace />;
  }

  return children;
}
