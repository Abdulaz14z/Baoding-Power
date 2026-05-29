import { useEffect, useRef } from "react";
import { removeDarkBackground } from "../utils/logoBackground";

const LOGO_SRC = "/assets/brand-logo.png";

export default function BrandLogo({ className = "brand-logo", alt = "Baoding Power555 logo" }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) removeDarkBackground(ref.current);
  }, []);

  return (
    <img
      ref={ref}
      className={className}
      src={LOGO_SRC}
      alt={alt}
      decoding="async"
    />
  );
}
