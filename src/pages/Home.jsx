import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SocialIcons from "../components/SocialIcons";
import BrandLogo from "../components/BrandLogo";
import Reveal from "../components/Reveal";
import { useLanguage } from "../context/LanguageContext";
import { PRODUCTS } from "../i18n/translations";
import { handleSectionClick } from "../utils/scrollToSection";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header variant="home" />
      <main id="main">
        <section className="section hero-section">
          <div className="container">
            <div className="hero-banner" data-tilt3d data-tilt-max-rotate="10" data-tilt-lift="8" data-tilt-perspective="1000">
              <div className="hero-glow" aria-hidden="true" />
              <div className="hero-grid">
                <Reveal className="hero-copy" delay={0}>
                  <div className="kicker">Baoding • Power • 555</div>
                  <h1>{t.hero_title}</h1>
                  <p className="lead">{t.hero_lead}</p>
                  <div className="cta-row">
                    <a
                      className="btn btn-primary"
                      href="#products"
                      onClick={(e) => handleSectionClick(e, "products")}
                    >
                      {t.cta_view}
                    </a>
                    <a
                      className="btn btn-ghost"
                      href="#contact"
                      onClick={(e) => handleSectionClick(e, "contact")}
                    >
                      {t.cta_contact}
                    </a>
                  </div>
                  <div className="stats" aria-label="Highlights">
                    <div className="stat">
                      <b>12V</b>
                      <span>{t.stat_1}</span>
                    </div>
                    <div className="stat">
                      <b>EFB</b>
                      <span>{t.stat_2}</span>
                    </div>
                    <div className="stat">
                      <b>1Y+</b>
                      <span>{t.stat_3}</span>
                    </div>
                  </div>
                </Reveal>
                <Reveal className="hero-visual" delay={120} aria-hidden="true">
                  <BrandLogo className="hero-logo" alt="" />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="section">
          <div className="container">
            <Reveal delay={0}>
              <h2>{t.products_title}</h2>
            </Reveal>
            <div className="products">
              {PRODUCTS.map((p, i) => (
                <Reveal key={p.id} delay={i * 100}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container two-col">
            <Reveal className="about-copy" delay={0}>
              <h2>{t.about_title}</h2>
              <p className="lead">{t.about_desc}</p>
              <p>{t.about_para2}</p>
              <p>{t.about_para3}</p>
              <ul className="checklist">
                <li>{t.about_li1}</li>
                <li>{t.about_li2}</li>
                <li>{t.about_li3}</li>
                <li>{t.about_li4}</li>
                <li>{t.about_li5}</li>
                <li>{t.about_li6}</li>
              </ul>
            </Reveal>
            <aside className="about-aside">
              <Reveal delay={80}>
                <div className="card">
                  <div className="card-body">
                    <div className="card-title">{t.about_card_title}</div>
                    <p className="card-muted">{t.about_card_desc}</p>
                    <div className="cta-row">
                      <a
                        className="btn btn-primary"
                        href="#contact"
                        onClick={(e) => handleSectionClick(e, "contact")}
                      >
                        {t.about_card_cta}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="card">
                  <div className="card-body">
                    <div className="card-title compat-heading">{t.compat_card_title}</div>
                    <p className="card-muted">{t.compat_card_desc}</p>
                    <div className="cta-row">
                      <Link className="btn btn-primary" to="/compatibility#compatibility">
                        {t.compat_go}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container two-col">
            <Reveal delay={0}>
              <h2>{t.contact_title}</h2>
              <p className="lead">{t.contact_desc}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="card contact-card">
                <div className="rows">
                  <div className="row">
                    <div className="label">{t.phone}</div>
                    <div className="value">
                      <a className="phone" href="tel:+998950909000">
                        +998 (95) 090-90-00
                      </a>
                    </div>
                  </div>
                  <div className="row">
                    <div className="label">{t.brand}</div>
                    <div className="value">Baoding Power555</div>
                  </div>
                  <div className="row">
                    <div className="label">{t.social}</div>
                    <SocialIcons />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer variant="home" />
    </>
  );
}
