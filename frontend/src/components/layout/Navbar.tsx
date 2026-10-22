import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useTranslation } from "react-i18next";
import { AppBar, Toolbar, IconButton, Typography, Box, Avatar, Menu, MenuItem, Divider, Tooltip } from "@mui/material";
import { Menu as MenuIcon, Logout } from "@mui/icons-material";

type NavbarProps = { title?: string; onToggleSidebar?: () => void; onLogout?: () => Promise<void>; Name?: string };

const Navbar: React.FC<NavbarProps> = ({ title = "Dashboard", onToggleSidebar, onLogout, Name = "Admin" }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const displayName = user?.name || Name || user?.email || "Admin";
  const initials = displayName.trim().slice(0, 1).toUpperCase();

  return <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider", color: "text.primary" }}>
    <Toolbar sx={{ minHeight: { xs: 62, md: 72 }, px: { xs: 1.5, sm: 2.5 }, gap: { xs: 1, sm: 2 } }}>
      {onToggleSidebar && <Tooltip title={t("navigation.navbar.toggleMenu", { defaultValue: "Abrir menú" })}>
        <IconButton onClick={onToggleSidebar} edge="start" color="inherit" aria-label={t("navigation.navbar.toggleMenu", { defaultValue: "Abrir menú" })}><MenuIcon /></IconButton>
      </Tooltip>}
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Typography variant="h6" component="h1" noWrap sx={{ fontWeight: 750, lineHeight: 1.2, fontSize: { xs: "1rem", sm: "1.2rem" } }}>{title}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.4 }}>
          <Box component="span" sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "success.main", flexShrink: 0 }} />
          <Typography variant="caption" color="text.secondary" noWrap>{t("navigation.publicNavbar.status")}</Typography>
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1.5 }, flexShrink: 0 }}>
        <LanguageSelector />
        <IconButton onClick={(event) => setAnchorEl(event.currentTarget)} aria-label={t("navigation.navbar.profile", { defaultValue: "Perfil" })} aria-haspopup="true" aria-expanded={Boolean(anchorEl)}>
          <Avatar sx={{ bgcolor: "primary.main", width: { xs: 34, sm: 40 }, height: { xs: 34, sm: 40 }, fontSize: "0.95rem" }}>{initials}</Avatar>
        </IconButton>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }} slotProps={{ paper: { sx: { mt: 1, width: 250, borderRadius: 2 } } }}>
          <Box sx={{ px: 2, py: 1.25, minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary">{t("navigation.navbar.signedInAs", { defaultValue: "Sesión iniciada como" })}</Typography>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>{user?.email || displayName}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => { setAnchorEl(null); void onLogout?.(); }}><Logout fontSize="small" sx={{ mr: 1, color: "error.main" }} /><Typography color="error">{t("navigation.navbar.logout")}</Typography></MenuItem>
        </Menu>
      </Box>
    </Toolbar>
  </AppBar>;
};

export default Navbar;
