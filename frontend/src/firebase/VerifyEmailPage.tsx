import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert, Box, Button, CircularProgress, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";

type VerificationLocationState = { email?: string; sent?: boolean; errorCode?: string };

const errorKeyFor = (code?: string) => {
  const known = [
    "auth/invalid-email", "auth/user-disabled", "auth/too-many-requests",
    "auth/operation-not-allowed", "auth/unauthorized-continue-uri",
    "auth/invalid-continue-uri", "auth/network-request-failed",
    "auth/no-current-user", "auth/already-verified", "auth/refresh-failed",
  ];
  return known.includes(code || "") ? code!.replace("auth/", "") : "unknown";
};

const VerifyEmailPage = () => {
  const { t } = useTranslation();
  const { firebaseUser, resendVerificationEmail, refreshEmailVerification } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = (location.state as VerificationLocationState | null) || {};
  const email = initial.email || firebaseUser?.email || "";
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [sent, setSent] = useState(Boolean(initial.sent));
  const [errorCode, setErrorCode] = useState(initial.errorCode || "");
  const [notVerified, setNotVerified] = useState(false);

  const resend = async () => {
    if (sending || !firebaseUser || firebaseUser.emailVerified) return;
    setSending(true);
    setErrorCode("");
    setSent(false);
    const result = await resendVerificationEmail();
    if (result.sent) {
      setSent(true);
    } else {
      setErrorCode(result.errorCode || "auth/unknown");
    }
    setSending(false);
  };

  const checkStatus = async () => {
    setChecking(true);
    setErrorCode("");
    setNotVerified(false);
    try {
      if (await refreshEmailVerification()) {
        navigate("/app/dashboard", { replace: true });
      } else {
        setNotVerified(true);
      }
    } catch {
      setErrorCode("auth/refresh-failed");
    } finally {
      setChecking(false);
    }
  };

  return (
    <Box sx={{ minHeight: "calc(100vh - 72px)", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Paper elevation={6} sx={{ maxWidth: 480, width: "100%", p: { xs: 2.5, sm: 4 }, textAlign: "center", borderRadius: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", mb: 2 }}>
          {t("emailVerification.title")}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {t("emailVerification.instructions")}
        </Typography>
        {email && <Typography sx={{ mb: 2, fontWeight: 700, overflowWrap: "anywhere" }}>{email}</Typography>}

        {sent && <Alert severity="success" sx={{ mb: 2 }}>{t("emailVerification.sent")}</Alert>}
        {notVerified && <Alert severity="warning" sx={{ mb: 2 }}>{t("emailVerification.notVerified")}</Alert>}
        {errorCode && <Alert severity="error" role="alert" sx={{ mb: 2 }}>
          {t(`emailVerification.errors.${errorKeyFor(errorCode)}`, { defaultValue: t("emailVerification.errors.unknown") })}
          <Typography component="span" variant="caption" sx={{ display: "block", mt: 0.5 }}>{errorCode}</Typography>
        </Alert>}

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, pt: 1 }}>
          <Button fullWidth onClick={checkStatus} variant="contained" size="large" disabled={checking}>
            {checking ? <CircularProgress size={24} color="inherit" /> : t("emailVerification.checkButton")}
          </Button>
          <Button fullWidth onClick={resend} disabled={sending || checking || !firebaseUser || !!firebaseUser.emailVerified} variant="outlined">
            {sending ? <CircularProgress size={22} /> : t("emailVerification.resendButton")}
          </Button>
          <Button component={Link} to="/login" fullWidth variant="text">{t("emailVerification.loginButton")}</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default VerifyEmailPage;
