import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { handleSectionClick } from "../utils/scrollToSection";

function NavLinks({ isBuy, t, onNavigate, className = "" }) {
  return (
    <div className={`nav-links ${className}`.trim()}>
      {isBuy ? (
        <>
          <Link to="/#products" onClick={onNavigate}>
            {t.nav_products}
          </Link>
          <Link to="/#contact" onClick={onNavigate}>
            {t.nav_contact}
          </Link>
          <Link to="/" onClick={onNavigate}>
            {t.nav_home}
          </Link>
        </>
      ) : (
        <>
          <a
            href="#products"
            onClick={(e) => handleSectionClick(e, "products", onNavigate)}
          >
            {t.nav_products}
          </a>
          <a
            href="#about"
            onClick={(e) => handleSectionClick(e, "about", onNavigate)}
          >
            {t.nav_about}
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSectionClick(e, "contact", onNavigate)}
          >
            {t.nav_contact}
          </a>
        </>
      )}
    </div>
  );
}

function LangSwitcher({ lang, setLang, onSelect, className = "" }) {
  const { t } = useLanguage();
  return (
    <div className={`lang ${className}`.trim()} role="group" aria-label={t.lang_label}>
      {["uz", "ru", "en"].map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? "is-active" : ""}
          onClick={() => {
            setLang(code);
            onSelect?.();
          }}
          aria-pressed={lang === code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Header({ variant = "home" }) {
  const { t, lang, setLang } = useLanguage();
  const [navOpen, setNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  const isBuy = variant === "buy";
  const closeMenu = () => setNavOpen(false);

  return (
    <header className={`header ${navOpen ? "header--open" : ""}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Baoding Power555" onClick={closeMenu}>
          <span className="brand-wordmark">Baoding Power</span>
        </Link>

        <div className="header-desktop-only">
          <nav className="header-nav-desktop" aria-label="Primary">
            <NavLinks isBuy={isBuy} t={t} onNavigate={closeMenu} />
          </nav>
          <LangSwitcher
            lang={lang}
            setLang={setLang}
            className="header-lang-desktop"
          />
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label={navOpen ? t.menu_close : t.menu_open}
          aria-expanded={navOpen}
          onClick={() => setNavOpen((o) => !o)}
        >
          <span className="nav-toggle-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        className="nav-backdrop"
        data-open={navOpen ? "true" : "false"}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        className="nav-panel"
        data-open={navOpen ? "true" : "false"}
        aria-label="Mobile menu"
      >
        <div className="container nav-inner">
          <NavLinks isBuy={isBuy} t={t} onNavigate={closeMenu} />
          <div className="nav-lang">
            <div className="nav-lang-label">{t.lang_label}</div>
            <LangSwitcher lang={lang} setLang={setLang} onSelect={closeMenu} />
          </div>
        </div>
      </nav>
    </header>
  );
}
