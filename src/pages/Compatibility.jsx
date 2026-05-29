import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { useLanguage } from "../context/LanguageContext";
import { COMPAT_ITEMS } from "../i18n/translations";
import { scrollToSection } from "../utils/scrollToSection";

export default function Compatibility() {
  const { t } = useLanguage();

  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollToSection("compatibility"));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <Header variant="buy" />
      <main id="compatibility" className="section">
        <div className="container">
          <Reveal delay={0}>
            <h1 className="compat-heading">{t.compat_page_heading}</h1>
            <p className="lead">{t.compat_card_desc}</p>
          </Reveal>

          <div className="compat-grid">
            {COMPAT_ITEMS.map((item, i) => (
              <Reveal key={item.ah} delay={80 + i * 100}>
                <article className="card compat-card">
                  <div className="compat-card-media">
                    <img src={item.image} alt={item.ah} loading="lazy" decoding="async" />
                  </div>
                  <div className="card-body">
                    <h2 className="compat-card-title">{item.ah}</h2>
                    <ul className="compat-car-list">
                      {item.cars.map((car) => (
                        <li key={car}>{car}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="cta-row">
              <Link className="btn btn-ghost" to="/#main">
                {t.compat_back}
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer variant="buy" />
    </>
  );
}
