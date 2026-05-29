import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { handleSectionClick } from "../utils/scrollToSection";

export default function Footer({ variant = "home" }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const isBuy = variant === "buy";

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span className="mark">Baoding</span>
          <span>
            © {year} Baoding Power555
          </span>
        </div>
        <div className="footer-links">
          {isBuy ? (
            <>
              <Link to="/#products">{t.nav_products}</Link>
              <Link to="/#contact">{t.nav_contact}</Link>
            </>
          ) : (
            <>
              <a
                href="#products"
                onClick={(e) => handleSectionClick(e, "products")}
              >
                {t.nav_products}
              </a>
              <a
                href="#contact"
                onClick={(e) => handleSectionClick(e, "contact")}
              >
                {t.nav_contact}
              </a>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
