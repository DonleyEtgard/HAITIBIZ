import React, { useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const { forgotPassword, error, clearError, isLoading } = useAuth();
  const { t } = useTranslation();

  // Auto clear errors
  useEffect(() => {
    if (localError || error) {
      const timer = setTimeout(() => {
        setLocalError(null);
        clearError();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [localError, error, clearError]);

  // Clear errors when unmounting
  useEffect(() => {
    return () => clearError();
  }, [clearError]);


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLocalError(null);
    clearError();

    if (!email.trim()) {
      setLocalError(t("auth.enterYourEmail"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setLocalError(t("auth.invalidEmail"));
      return;
    }

    try {
      await forgotPassword(email.trim().toLowerCase());
      setIsEmailSent(true);
    } catch (err: unknown) {
      console.error("Error al solicitar recuperación:", err);
    }
  };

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

            <p className="haitibiz-subtitle">
              {t("auth.accountRecovery")}
            </p>
          </div>

          {/* ERROR ALERT */}
          {(localError || error) && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 animate-in fade-in slide-in-from-top-2 duration-300 flex items-center gap-3"
            >
              <span className="text-lg">⚠️</span>

              <p className="text-sm font-medium text-red-400">
                {localError || error}
              </p>
            </div>
          )}

          {isEmailSent ? (

            /* SUCCESS STATE */
            <div className="space-y-6">

              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">

                <div className="text-4xl">📧</div>

                <h2 className="text-lg font-bold text-emerald-300">
                  {t("auth.instructionsSent")}
                </h2>

                <p className="text-sm text-emerald-300/70">
                  {t("auth.instructionsSentMessage")}
                </p>

                <p className="text-xs text-slate-400 break-all">
                  {email}
                </p>

              </div>

              <Link
                to="/login"
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition active:scale-[0.98] flex items-center justify-center"
              >
                {t("auth.backToLogin")}
              </Link>

            </div>

          ) : (

            /* RECOVERY FORM */
            <form onSubmit={handleSubmit} className="auth-form space-y-6">

              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-white mb-2">
                  {t("auth.forgotPasswordTitle")}
                </h2>

                <p className="text-sm text-slate-400">
                  {t("auth.forgotPasswordSubtitle")}
                </p>
              </div>

              {/* EMAIL */}
              <label htmlFor="email" className="auth-field">
                {t("auth.emailAddress")}

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  disabled={isLoading}
                />
              </label>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={isLoading}
                aria-busy={isLoading}
                className="w-full mt-4 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition active:scale-[0.98] disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                    <span>{t("auth.processing")}</span>
                  </div>
                ) : (
                  t("auth.sendInstructions")
                )}
              </button>

              {/* BACK TO LOGIN */}
              <p className="mt-8 text-center text-slate-400 text-sm font-medium">
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 font-bold transition-colors underline underline-offset-4"
                >
                  {t("auth.backToLogin")}
                </Link>
              </p>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;