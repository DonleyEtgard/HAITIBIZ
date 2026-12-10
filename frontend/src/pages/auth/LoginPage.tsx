import React, { useState,useEffect,} from "react";

import { useNavigate, useLocation, Link } from "react-router-dom";


import { useAuth } from "@/context/AuthContext";
import { useTranslation } from "react-i18next";

type LoginLocationState = { from?: { pathname?: string } };

// ============================================================================
// COMPONENT
// ============================================================================

const LoginPage: React.FC = () => {

  const navigate = useNavigate();

  const location = useLocation();

  const { login, isLoading, error,clearError } = useAuth();
  const { t } = useTranslation();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [formError, setFormError] =
    useState<string | null>(null);

  const [showPassword, setShowPassword] =
    useState(false);

  // ========================================================================
  // EFFECTS
  // ========================================================================

  /**
   * Auto clear errors
   */
  useEffect(() => {
    if (formError || error) {
      const timer = setTimeout(() => {
        setFormError(null);

        clearError();
      }, 5000);

      return () =>
        clearTimeout(timer);
    }
  }, [
    formError,
    error,
    clearError,
  ]);
  /**
   * Login submit
   */
  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    // clear old errors
    setFormError(null);

    // validation
    if (!email.trim()) {
      setFormError(
        t("auth.pleaseEnterEmail")
      );

      return;
    }

    if (!password.trim()) {
      setFormError(
        t("auth.pleaseEnterPassword")
      );

      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setFormError(
        t("auth.invalidEmail")
      );

      return;
    }

    try {
      await login(
        email.trim(),
        password
      );

      const from = (location.state as LoginLocationState | null)?.from?.pathname || "/app/dashboard";
      navigate(from, { replace: true });
    } catch (err: unknown) {
      console.error(
        "❌ Login error:",
        err
      );

      const code = typeof err === "object" && err !== null && "code" in err
        ? String((err as { code: unknown }).code)
        : "";
      const invalidCredentials = "El correo electrónico o la contraseña son incorrectos. Verifica tus datos e inténtalo nuevamente.";
      const messages: Record<string, string> = {
        "auth/invalid-credential": invalidCredentials,
        "auth/wrong-password": invalidCredentials,
        "auth/user-not-found": invalidCredentials,
        "auth/invalid-email": invalidCredentials,
        "auth/too-many-requests": "Demasiados intentos fallidos. Por seguridad, intenta de nuevo en unos minutos.",
        "auth/network-request-failed": "Error de conexión. Verifica tu acceso a internet.",
      };
      setFormError(messages[code] || "Ocurrió un error al iniciar sesión. Inténtalo de nuevo.");
    }
  };

  // ========================================================================
  // RENDER
  // ========================================================================

  return (
    <div className="auth-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="w-full z-10 animate-in fade-in zoom-in duration-500">
        <div className="form-container">
          {/* HEADER */}
          <div className="flex flex-col items-center mb-10">
            <div className="haitibiz-logo mb-4">
              <span className="haitibiz-logo-icon">🏪</span>
            </div>
            <h1 className="haitibiz-title">
              HAITI<span>BIZ</span>
            </h1>
            <p className="haitibiz-subtitle">{t("auth.professionalERPPlatform")}</p>
          </div>

          {/* ERROR ALERT */}
          {(formError || error) && (
            <div role="alert" aria-live="polite" className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 animate-in fade-in slide-in-from-top-2 duration-300 flex items-center gap-3">
              <span className="text-lg">⚠️</span>
              <p className="text-sm font-medium text-red-400">{formError || error}</p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="auth-form space-y-6">
            <label htmlFor="email" className="auth-field">
              {t("auth.emailAddress")}
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                disabled={isLoading}
                required
              />
            </label>

            <label htmlFor="password" className="auth-field">
              <div className="flex justify-between items-center w-full">
                <span>{t("auth.password")}</span>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs font-bold text-blue-400 hover:text-blue-300"
                  style={{ background: 'none', boxShadow: 'none', width: 'auto', padding: 0, margin: 0 }}
                >
                  {showPassword ? t("auth.hide") : t("auth.show")}
                </button>
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={isLoading}
                required
              />
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors tracking-wide"
                >
                  {t("auth.forgotPassword")}
                </Link>
              </div>
            </label>

           <button
             type="submit" disabled={isLoading} aria-busy={isLoading}
             className="w-full mt-4 py-2.5 rounded-xl bg-blue-600 text-white font-medium
             hover:bg-blue-700 transition active:scale-[0.98] disabled:opacity-50"
            >
          {isLoading ? ( <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>{t("auth.processing")}</span>
            </div>
            ) : ( t("auth.login")
           )}
         </button>

            <p className="mt-8 text-center text-slate-400 text-sm font-medium">
                {t("auth.dontHaveAccount")}{" "}
              <button
                onClick={() => navigate("/register")}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-medium 
                 hover:bg-blue-700 transition 
                active:scale-[0.98]
                disabled:opacity-50"
               >
            {t("auth.createAccount")}
          </button>
          </p>
          </form>

        </div>

      </div>
    </div>
  );
};

export default LoginPage;
