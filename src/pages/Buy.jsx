import Header from "../components/Header";
import Footer from "../components/Footer";
import SocialIcons from "../components/SocialIcons";
import Reveal from "../components/Reveal";
import { useLanguage } from "../context/LanguageContext";

export default function Buy() {
  const { t } = useLanguage();

  return (
    <>
      <Header variant="buy" />
      <main className="section">
        <div className="container">
          <Reveal delay={0}>
            <h1>{t.buy_title}</h1>
          </Reveal>

          <div className="buy-duo" aria-label="Order & Contact and support cards">
            <Reveal delay={80}>
              <section className="card buy-card" aria-label="Order & contact card">
                <div className="rows">
                  <div className="row">
                    <div className="label">{t.location_label}</div>
                    <div id="location" className="loc">
                      Nazarbek Pochta
                      <br />
                      Farhod Bozori
                    </div>
                  </div>
                  <div className="row">
                    <div className="label">{t.phone}</div>
                    <div className="value">
                      <a className="phone" href="tel:+998950909000">
                        +998 (95) 090-90-00
                      </a>
                    </div>
                  </div>
                  <div className="row">
                    <div className="label">{t.social}</div>
                    <SocialIcons />
                  </div>
                </div>
              </section>
            </Reveal>

            <Reveal delay={180}>
              <aside className="card buy-card" aria-label="Support card">
                <div className="card-body">
                  <div className="card-title">{t.support_title}</div>
                  <p className="card-muted">{t.support_desc}</p>
                  <div className="cta-row">
                    <a className="btn btn-primary" href="tel:+998950909000">
                      {t.call_now}
                    </a>
                    <a className="btn btn-ghost" href="/#products">
                      {t.back_btn}
                    </a>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer variant="buy" />
    </>
  );
}
