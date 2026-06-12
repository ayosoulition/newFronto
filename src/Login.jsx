import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Spinner from "./Spinner";
import "./Login.css";

const ROLE_HOME = { admin: "/admin", serveur: "/serveur", caisse: "/caisse" };

const EyeIcon = ({ open }) =>
  open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const AlertIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, user, loading: authLoading } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);

  // Already logged in — go straight to their dashboard
  if (!authLoading && isAuthenticated && user) {
    return <Navigate to={ROLE_HOME[user.role] || "/home"} replace />;
  }

  if (authLoading) return <Spinner fullPage label="Vérification…" />;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;

    setError("");
    setLoading(true);

    const result = await login(username.trim(), password);

    if (result.success) {
      navigate(ROLE_HOME[result.role] || "/home", { replace: true });
    } else {
      setError(result.error || "Identifiants incorrects");
      setShakeKey((k) => k + 1);
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleLogin} noValidate>

        {/* ── Header ── */}
        <div className="login-header">
          <div className="login-logo">🍽</div>
          <h1 className="login-title">Espace Personnel</h1>
          <p className="login-subtitle">Connectez-vous pour accéder à votre espace</p>
        </div>

        {/* ── Error ── */}
        {error && (
          <div key={shakeKey} className="login-error login-error--shake">
            <AlertIcon />
            {error}
          </div>
        )}

        {/* ── Fields ── */}
        <div className="login-fields">
          <div className="login-field">
            <label className="login-label" htmlFor="username">Nom d'utilisateur</label>
            <div className="login-input-wrap">
              <input
                id="username"
                className="login-input"
                type="text"
                placeholder="ex: serveur1"
                autoComplete="username"
                autoCapitalize="none"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="password">Mot de passe</label>
            <div className="login-input-wrap">
              <input
                id="password"
                className="login-input login-input--password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Submit ── */}
        <button className="login-btn" type="submit" disabled={loading || !username.trim() || !password}>
          {loading ? <><Spinner sm white />Connexion…</> : "Se connecter"}
        </button>

      </form>
    </div>
  );
}
