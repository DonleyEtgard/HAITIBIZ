import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import InstallPWAButton from "../InstallPWAButton";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useTranslation } from "react-i18next";

const PublicNavbar = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["/", t("navigation.publicNavbar.home")],
    ["/about", t("navigation.publicNavbar.about")],
    ["/contact", t("navigation.publicNavbar.contact")],
    ["/login", t("navigation.publicNavbar.login")],
  ];

  return (
    <header className="public-navbar">
      <div className="public-navbar-inner">
        <Link to="/" className="public-brand" aria-label="HAITIBIZ inicio">
          <span className="haitibiz-logo" aria-hidden="true"><span className="haitibiz-logo-icon">H</span></span>
          <span className="public-brand-copy">
            <span className="haitibiz-title">HAITI<span>BIZ</span></span>
            <span className="haitibiz-subtitle">ERP · SaaS · POS</span>
          </span>
        </Link>

        <IconButton
          className="public-menu-toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="public-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          sx={{ display: { xs: "inline-flex", md: "none" }, color: "inherit" }}
        >{menuOpen ? <CloseIcon /> : <MenuIcon />}</IconButton>

        <nav id="public-navigation" className={`public-navigation${menuOpen ? " is-open" : ""}`} aria-label="Navegación principal">
          <div className="public-links">
            {links.map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)}>{label}</Link>)}
          </div>
          <div className="public-actions">
            <span className="public-status"><span />{t("navigation.publicNavbar.status")}</span>
            <LanguageSelector />
            <InstallPWAButton />
            <Link to="/register" className="public-cta" onClick={() => setMenuOpen(false)}>{t("navigation.publicNavbar.access")}</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default PublicNavbar;
