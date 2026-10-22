import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import { Drawer, Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, Tooltip, useTheme, useMediaQuery } from "@mui/material";
import { Dashboard, PointOfSale, Inventory2, People, Warehouse, ManageAccounts, AdminPanelSettings, History, Assessment, CreditCard, Logout } from "@mui/icons-material";

type SidebarProps = { isOpen: boolean; onClose: () => void; onLogout: () => Promise<void> };
const drawerWidth = 272;
const drawerCollapsedWidth = 76;

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onLogout }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const mainItems = [
    { to: "/app/dashboard", icon: <Dashboard />, label: t("navigation.sidebar.dashboard"), end: true },
    { to: "/app/sales", icon: <PointOfSale />, label: t("navigation.sidebar.sales") },
    { to: "/app/products", icon: <Inventory2 />, label: t("navigation.sidebar.products") },
    { to: "/app/customers", icon: <People />, label: t("navigation.sidebar.customers") },
    { to: "/app/stock", icon: <Warehouse />, label: t("navigation.sidebar.stock") },
  ];
  const adminItems = [
    { to: "/app/users", icon: <ManageAccounts />, label: t("navigation.sidebar.users") },
    { to: "/app/users/roles", icon: <AdminPanelSettings />, label: t("navigation.sidebar.roles") },
    { to: "/app/audit-log", icon: <History />, label: t("navigation.sidebar.audit") },
    { to: "/app/reports/sales", icon: <Assessment />, label: t("navigation.sidebar.reports") },
    { to: "/app/subscription", icon: <CreditCard />, label: t("navigation.sidebar.subscription") },
  ];
  const expanded = isDesktop ? isOpen : true;

  const renderItems = (items: typeof mainItems) => items.map((item) => (
    <ListItem key={item.to} disablePadding sx={{ display: "block" }}>
      <Tooltip title={expanded ? "" : item.label} placement="right" arrow>
        <ListItemButton component={NavLink} to={item.to} end={item.end} onClick={onClose}
          sx={{ minHeight: 46, justifyContent: expanded ? "initial" : "center", px: 2, my: 0.4, mx: 0.5, borderRadius: 2,
            "&.active": { bgcolor: "action.selected", color: "primary.main", "& .MuiListItemIcon-root": { color: "primary.main" } } }}>
          <ListItemIcon sx={{ minWidth: 0, mr: expanded ? 2 : 0, justifyContent: "center", color: "text.secondary" }}>{item.icon}</ListItemIcon>
          <ListItemText primary={item.label} sx={{ opacity: expanded ? 1 : 0, whiteSpace: "nowrap", "& .MuiTypography-root": { fontWeight: 600 } }} />
        </ListItemButton>
      </Tooltip>
    </ListItem>
  ));

  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", px: 1, py: 1.5, overflowX: "hidden" }}>
      <Box sx={{ display: "flex", alignItems: "center", minHeight: 56, px: expanded ? 1.5 : 0, justifyContent: expanded ? "flex-start" : "center", gap: 1.5 }}>
        <Box sx={{ width: 38, height: 38, borderRadius: 2, bgcolor: "primary.main", color: "primary.contrastText", display: "grid", placeItems: "center", fontWeight: 800, flexShrink: 0 }}>H</Box>
        {expanded && <Box sx={{ minWidth: 0 }}><Typography sx={{ fontWeight: 800 }} noWrap>HAITIBIZ</Typography><Typography variant="caption" color="text.secondary">ERP · SaaS · POS</Typography></Box>}
      </Box>
      <Divider sx={{ my: 1.5 }} />
      {expanded && <Typography variant="overline" color="text.secondary" sx={{ px: 1.5 }}>{t("navigation.sidebar.mainMenu", { defaultValue: "Menú principal" })}</Typography>}
      <List sx={{ pt: 0.5 }}>{renderItems(mainItems)}</List>
      {(user?.role === "admin" || user?.role === "superadmin") && <>
        <Divider sx={{ my: 1.5 }} />
        {expanded && <Typography variant="overline" color="text.secondary" sx={{ px: 1.5 }}>{t("navigation.sidebar.administration", { defaultValue: "Administración" })}</Typography>}
        <List sx={{ pt: 0.5 }}>{renderItems(adminItems)}</List>
      </>}
      <Box sx={{ mt: "auto" }}><Divider sx={{ my: 1.5 }} />
        <Tooltip title={expanded ? "" : t("navigation.sidebar.logout")} placement="right" arrow>
          <ListItemButton onClick={() => { void onLogout(); }} sx={{ minHeight: 46, justifyContent: expanded ? "initial" : "center", px: 2, mx: 0.5, borderRadius: 2, color: "error.main" }}>
            <ListItemIcon sx={{ minWidth: 0, mr: expanded ? 2 : 0, justifyContent: "center", color: "inherit" }}><Logout /></ListItemIcon>
            <ListItemText primary={t("navigation.sidebar.logout")} sx={{ opacity: expanded ? 1 : 0, whiteSpace: "nowrap" }} />
          </ListItemButton>
        </Tooltip>
      </Box>
    </Box>
  );

  return <Box component="nav" aria-label={t("navigation.sidebar.dashboard")} sx={{ width: { md: isOpen ? drawerWidth : drawerCollapsedWidth }, flexShrink: { md: 0 }, transition: theme.transitions.create("width") }}>
    <Drawer variant={isDesktop ? "permanent" : "temporary"} open={isDesktop || isOpen} onClose={onClose} ModalProps={{ keepMounted: true }}
      sx={{ "& .MuiDrawer-paper": { width: isDesktop ? (isOpen ? drawerWidth : drawerCollapsedWidth) : drawerWidth, boxSizing: "border-box", borderRight: "1px solid", borderColor: "divider", overflowX: "hidden", transition: theme.transitions.create("width") } }}>
      {drawerContent}
    </Drawer>
  </Box>;
};

export default Sidebar;
