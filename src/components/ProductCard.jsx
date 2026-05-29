import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function ProductCard({ product }) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <article
      className="card product"
      data-tilt3d
      data-tilt-max-rotate="13"
      data-tilt-lift="12"
      data-tilt-perspective="900"
    >
      <div className="product-media">
        <img src={product.image} alt={product.id} loading="lazy" decoding="async" />
      </div>
      <div className="product-body">
        <div className="product-title">{t[product.titleKey]}</div>
        <div className="product-meta">{t[product.metaKey]}</div>
      </div>
      <div className="product-actions">
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => navigate(`/buy?product=${encodeURIComponent(product.id)}`)}
        >
          {t.buy}
        </button>
      </div>
    </article>
  );
}
