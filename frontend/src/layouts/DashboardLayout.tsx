import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const DashboardLayout = () => {
  const [open, setOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    if (window.innerWidth < 768) setOpen(false);
  }, [location.pathname]);

  const pageTitle = useMemo(() => {
    const path = location.pathname;
    if (path.includes("/users/roles")) return t("navigation.pageTitles.roles", { defaultValue: "Gestión de roles" });
    if (path.includes("/users")) return t("navigation.pageTitles.users", { defaultValue: "Administración de usuarios" });
    if (path.includes("/products")) return t("navigation.pageTitles.products", { defaultValue: "Gestión de productos" });
    if (path.includes("/sales")) return t("navigation.pageTitles.sales", { defaultValue: "Panel de ventas" });
    if (path.includes("/customers")) return t("navigation.pageTitles.customers", { defaultValue: "Directorio de clientes" });
    if (path.includes("/stock")) return t("navigation.pageTitles.stock", { defaultValue: "Control de inventario" });
    if (path.includes("/reports")) return t("navigation.pageTitles.reports", { defaultValue: "Informes de ventas" });
    if (path.includes("/subscription")) return t("navigation.pageTitles.subscription", { defaultValue: "Suscripción" });
    if (path.endsWith("/dashboard") || path === "/app") return t("dashboard.title");
    return "HAITIBIZ ERP";
  }, [location.pathname, t]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!user && location.pathname.startsWith("/app")) return null;

  return <div className="flex h-screen w-full overflow-hidden bg-background text-on-surface">
    <Sidebar isOpen={open} onClose={() => setOpen(false)} onLogout={handleLogout} />
    <div className="flex h-full min-w-0 flex-1 flex-col">
      <Navbar title={pageTitle} Name={user?.name || user?.email || "Usuario"} onToggleSidebar={() => setOpen((current) => !current)} onLogout={handleLogout} />
      <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 md:p-6"><Outlet /></main>
    </div>
  </div>;
};

export default DashboardLayout;
