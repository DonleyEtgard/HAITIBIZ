import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  Paper,
  Chip,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";

import {
  Business,
  ShoppingCart,
  People,
  Inventory,
  Analytics,
  Security,
  Phone,
  Email,
  LocationOn,
  WhatsApp,
  Instagram,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const HomePage = () => {
  const { t } = useTranslation();
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#050816",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#cbd5e1",
        }}
      >
        <Typography>Cargando...</Typography>
      </Box>
    );
  }

  const features = [
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(99, 102, 241, 0.12)",
            border: "1px solid rgba(99, 102, 241, 0.28)",
            boxShadow: "0 14px 30px rgba(99, 102, 241, 0.18)",
          }}
        >
          <Business sx={{ fontSize: 30, color: "#a78bfa" }} />
        </Box>
      ),
      title: t("home.feature1Title"),
      description: t("home.feature1Description"),
    },
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(139, 92, 246, 0.12)",
            border: "1px solid rgba(139, 92, 246, 0.28)",
            boxShadow: "0 14px 30px rgba(139, 92, 246, 0.18)",
          }}
        >
          <ShoppingCart sx={{ fontSize: 30, color: "#c4b5fd" }} />
        </Box>
      ),
      title: t("home.feature2Title"),
      description: t("home.feature2Description"),
    },
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(6, 182, 212, 0.12)",
            border: "1px solid rgba(6, 182, 212, 0.28)",
            boxShadow: "0 14px 30px rgba(6, 182, 212, 0.18)",
          }}
        >
          <People sx={{ fontSize: 30, color: "#67e8f9" }} />
        </Box>
      ),
      title: t("home.feature3Title"),
      description: t("home.feature3Description"),
    },
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(99, 102, 241, 0.12)",
            border: "1px solid rgba(99, 102, 241, 0.28)",
            boxShadow: "0 14px 30px rgba(99, 102, 241, 0.18)",
          }}
        >
          <Inventory sx={{ fontSize: 30, color: "#a78bfa" }} />
        </Box>
      ),
      title: t("home.feature1Title"),
      description: t("home.feature1Description"),
    },
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(139, 92, 246, 0.12)",
            border: "1px solid rgba(139, 92, 246, 0.28)",
            boxShadow: "0 14px 30px rgba(139, 92, 246, 0.18)",
          }}
        >
          <Analytics sx={{ fontSize: 30, color: "#c4b5fd" }} />
        </Box>
      ),
      title: t("home.feature2Title"),
      description: t("home.feature2Description"),
    },
    {
      icon: (
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            bgcolor: "rgba(6, 182, 212, 0.12)",
            border: "1px solid rgba(6, 182, 212, 0.28)",
            boxShadow: "0 14px 30px rgba(6, 182, 212, 0.18)",
          }}
        >
          <Security sx={{ fontSize: 30, color: "#67e8f9" }} />
        </Box>
      ),
      title: t("home.feature3Title"),
      description: t("home.feature3Description"),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(99,102,241,0.24), transparent 28%), radial-gradient(circle at bottom right, rgba(6,182,212,0.17), transparent 22%), #050816",
        color: "#f8fafc",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 7, md: 10 },
          background:
            "linear-gradient(135deg, rgba(7, 10, 24, 0.96) 0%, rgba(15, 23, 42, 0.94) 42%, rgba(88, 28, 135, 0.8) 100%)",
          borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: "-10% -12% auto auto",
            width: { xs: 240, md: 500 },
            height: { xs: 240, md: 500 },
            borderRadius: "50%",
            background: "rgba(99, 102, 241, 0.18)",
            filter: "blur(120px)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: "auto auto -20% -8%",
            width: { xs: 220, md: 430 },
            height: { xs: 220, md: 430 },
            borderRadius: "50%",
            background: "rgba(6, 182, 212, 0.12)",
            filter: "blur(120px)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              gap: { xs: 5, md: 7 },
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Chip
                label="⚡ ERP • POS • SaaS • PWA"
                sx={{
                  mb: 3,
                  px: 1.75,
                  borderRadius: 999,
                  bgcolor: "rgba(99, 102, 241, 0.12)",
                  color: "#ddd6fe",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontSize: "0.72rem",
                }}
              />

              <Typography
                variant="h1"
                component="h1"
                sx={{
                  mb: 2,
                  fontSize: { xs: "2.9rem", sm: "3.8rem", md: "5.2rem" },
                  lineHeight: 0.96,
                  letterSpacing: "-0.06em",
                  fontWeight: 900,
                  background:
                    "linear-gradient(135deg, #f8fafc 0%, #c4b5fd 38%, #67e8f9 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textWrap: "balance",
                }}
              >
                HAITIBIZ ERP
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  mb: 3,
                  color: "#dbeafe",
                  fontWeight: 500,
                  lineHeight: 1.25,
                  letterSpacing: "-0.04em",
                }}
              >
                {t("home.heroSubtitle")}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mb: 4,
                  maxWidth: 660,
                  color: "#cbd5e1",
                  fontSize: { xs: "1rem", md: "1.08rem" },
                  lineHeight: 1.8,
                }}
              >
                {t("home.feature1Description")} {t("home.feature2Description")} {t("home.feature3Description")}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  size="large"
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.7,
                    fontWeight: 800,
                    textTransform: "none",
                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 52%, #06b6d4 100%)",
                    boxShadow: "0 18px 45px rgba(99, 102, 241, 0.48)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 22px 48px rgba(99, 102, 241, 0.56)",
                    },
                  }}
                >
                  {t("home.getStarted")}
                </Button>

                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  size="large"
                  sx={{
                    borderRadius: 3,
                    px: 4,
                    py: 1.7,
                    color: "white",
                    borderColor: "rgba(255,255,255,0.18)",
                    textTransform: "none",
                    fontWeight: 800,
                    background: "rgba(15, 23, 42, 0.32)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "rgba(139, 92, 246, 0.7)",
                      background: "rgba(255,255,255,0.04)",
                    },
                  }}
                >
                  {t("navigation.publicNavbar.login")}
                </Button>
              </Stack>
            </Box>

            <Box sx={{ flex: 1, width: "100%", maxWidth: 520, minWidth: 0 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, md: 3 },
                  borderRadius: 5,
                  background: "rgba(15, 23, 42, 0.78)",
                  border: "1px solid rgba(148, 163, 184, 0.18)",
                  boxShadow: "0 32px 80px rgba(15, 23, 42, 0.56)",
                  backdropFilter: "blur(18px)",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.15), transparent 35%, rgba(6,182,212,0.10) 100%)",
                    pointerEvents: "none",
                  },
                }}
              >
                <Box sx={{ position: "relative", zIndex: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      px: 1,
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontWeight: 700, color: "#e2e8f0" }}>Insights</Typography>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#22c55e" }} />
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#f59e0b" }} />
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#6366f1" }} />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: 1.5,
                      mb: 3,
                    }}
                  >
                    {[
                      { label: "Sales", value: "$89.4K", color: "#a78bfa" },
                      { label: "Orders", value: "1,280", color: "#67e8f9" },
                      { label: "Profit", value: "24.8%", color: "#34d399" },
                    ].map((item) => (
                      <Box
                        key={item.label}
                        sx={{
                          p: 1.5,
                          borderRadius: 3,
                          bgcolor: "rgba(15, 23, 42, 0.75)",
                          border: "1px solid rgba(148, 163, 184, 0.12)",
                          minHeight: 94,
                        }}
                      >
                        <Typography sx={{ color: "#94a3b8", fontSize: 12, mb: 1 }}>
                          {item.label}
                        </Typography>
                        <Typography sx={{ color: "white", fontWeight: 800, fontSize: 20 }}>
                          {item.value}
                        </Typography>
                        <Box sx={{ mt: 1.5, height: 6, borderRadius: 999, bgcolor: "rgba(148,163,184,0.12)" }}>
                          <Box sx={{ width: "75%", height: "100%", borderRadius: 999, bgcolor: item.color }} />
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  <Box
                    sx={{
                      borderRadius: 4,
                      background: "linear-gradient(180deg, rgba(15,23,42,0.82), rgba(30,41,59,0.8))",
                      border: "1px solid rgba(148, 163, 184, 0.12)",
                      p: 2,
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      <Typography sx={{ color: "#cbd5e1", fontWeight: 700 }}>Performance</Typography>
                      <Chip
                        label="Live"
                        size="small"
                        sx={{
                          bgcolor: "rgba(16,185,129,0.14)",
                          color: "#86efac",
                          borderRadius: 999,
                          fontWeight: 700,
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        position: "relative",
                        height: 170,
                        borderRadius: 3,
                        overflow: "hidden",
                        background:
                          "linear-gradient(180deg, rgba(99,102,241,0.18), rgba(15,23,42,0.08)), rgba(15,23,42,0.4)",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(transparent 0%, rgba(148,163,184,0.08) 50%, transparent 100%)",
                          backgroundSize: "100% 25%",
                        }}
                      />
                      <Box
                        sx={{
                          position: "absolute",
                          left: 12,
                          right: 12,
                          bottom: 18,
                          height: 94,
                          borderRadius: "12px 12px 0 0",
                          background:
                            "linear-gradient(180deg, rgba(99,102,241,0.28), rgba(6,182,212,0.12))",
                          clipPath:
                            "polygon(0% 100%, 0% 62%, 16% 59%, 24% 48%, 38% 55%, 52% 23%, 66% 40%, 84% 30%, 100% 8%, 100% 100%)",
                        }}
                      />
                    </Box>

                    <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>Revenue</Typography>
                        <Typography sx={{ color: "#f8fafc", fontWeight: 700 }}>$273K</Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>Conversion</Typography>
                        <Typography sx={{ color: "#f8fafc", fontWeight: 700 }}>8.2%</Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 11 } }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h2"
            sx={{
              color: "white",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              mb: 2,
            }}
          >
            {t("home.featuresTitle")}
          </Typography>
          <Typography sx={{ color: "#94a3b8", maxWidth: 720, mx: "auto", lineHeight: 1.8 }}>
            {t("home.heroSubtitle")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" },
            gap: 3,
          }}
        >
          {features.map((feature, index) => (
            <Card
              key={index}
              sx={{
                height: "100%",
                background: "rgba(15, 23, 42, 0.72)",
                borderRadius: 4,
                border: "1px solid rgba(148,163,184,0.12)",
                boxShadow: "0 20px 45px rgba(15, 23, 42, 0.26)",
                transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                color: "white",
                "&:hover": {
                  transform: "translateY(-8px)",
                  borderColor: "rgba(99, 102, 241, 0.45)",
                  boxShadow: "0 28px 60px rgba(99, 102, 241, 0.16)",
                },
              }}
            >
              <CardContent sx={{ p: 3.5, textAlign: "left" }}>
                <Box sx={{ mb: 2.5 }}>{feature.icon}</Box>
                <Typography variant="h5" sx={{ color: "white", fontWeight: 700, mb: 1.5 }}>
                  {feature.title}
                </Typography>
                <Typography sx={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.97rem" }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      <Box
        sx={{
          py: { xs: 7, md: 10 },
          background: "linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(30, 41, 59, 0.9) 32%, rgba(49, 46, 129, 0.9) 100%)",
          borderTop: "1px solid rgba(148,163,184,0.12)",
          borderBottom: "1px solid rgba(148,163,184,0.12)",
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography variant="h3" sx={{ color: "white", fontWeight: 800, mb: 2, letterSpacing: "-0.04em" }}>
            {t("home.getStarted")}
          </Typography>
          <Typography sx={{ color: "#dbeafe", mb: 4, lineHeight: 1.7, fontSize: { xs: "1rem", md: "1.2rem" } }}>
            {t("home.heroSubtitle")}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "center" }}>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              size="large"
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.8,
                fontWeight: 800,
                textTransform: "none",
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 48%, #06b6d4 100%)",
                boxShadow: "0 18px 40px rgba(99, 102, 241, 0.35)",
              }}
            >
              {t("auth.createAccount")}
            </Button>

            <Button
              component={Link}
              to="/contact"
              variant="outlined"
              size="large"
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.8,
                fontWeight: 800,
                textTransform: "none",
                color: "white",
                borderColor: "rgba(255,255,255,0.2)",
                background: "rgba(17, 24, 39, 0.2)",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.35)",
                  background: "rgba(255,255,255,0.04)",
                },
              }}
            >
              {t("home.contactUs")}
            </Button>
          </Stack>
        </Container>
      </Box>

      <Box sx={{ background: "linear-gradient(180deg, #020617 0%, #050816 100%)", py: { xs: 5, md: 6 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 4,
              alignItems: { xs: "flex-start", md: "flex-start" },
            }}
          >
            <Box sx={{ flex: 1.2, minWidth: 0 }}>
              <Typography variant="h5" sx={{ color: "white", fontWeight: 800, mb: 2 }}>
                HAITIBIZ
              </Typography>
              <Typography sx={{ color: "#94a3b8", lineHeight: 1.8, maxWidth: 520 }}>
                {t("home.heroSubtitle")}
              </Typography>

              <Stack direction="row" spacing={1.25} sx={{ mt: 3 }}>
                <Chip label="v1.0.0" sx={{ bgcolor: "rgba(99,102,241,0.22)", color: "white", borderRadius: 999 }} />
                <Chip label="PWA Ready" sx={{ bgcolor: "rgba(16,185,129,0.18)", color: "#bbf7d0", borderRadius: 999 }} />
              </Stack>
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h6" sx={{ color: "white", fontWeight: 700, mb: 2 }}>
                {t("navigation.publicNavbar.contact")}
              </Typography>

              <Stack spacing={2}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Email sx={{ color: "#8b5cf6" }} />
                  <Typography sx={{ color: "#cbd5e1" }}>soporte@haitibiz.com</Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Phone sx={{ color: "#8b5cf6" }} />
                  <Typography sx={{ color: "#cbd5e1" }}>+54 9 341 XXX XXXX</Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
                  <LocationOn sx={{ color: "#8b5cf6" }} />
                  <Typography sx={{ color: "#cbd5e1" }}>Rosario, Santa Fe, Argentina</Typography>
                  <IconButton
                    component="a"
                    href="https://wa.me/5493417401354"
                    target="_blank"
                    rel="noreferrer"
                    sx={{ color: "#4ade80", p: 0.6, bgcolor: "rgba(74, 222, 128, 0.12)" }}
                  >
                    <WhatsApp />
                  </IconButton>
                  <IconButton
                    component="a"
                    href="https://www.instagram.com/mdeetch?igsh=MXc2MW5zNzFscWY0eg%3D%3D&utm_source=qr"
                    target="_blank"
                    rel="noreferrer"
                    sx={{ color: "#f9a8d4", p: 0.6, bgcolor: "rgba(249, 168, 212, 0.12)" }}
                  >
                    <Instagram />
                  </IconButton>
                </Box>
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: "rgba(148,163,184,0.14)" }} />

          <Typography sx={{ color: "#64748b", textAlign: "center" }}>
            © 2026 HAITIBIZ ERP. {t("home.rightsReserved")}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;