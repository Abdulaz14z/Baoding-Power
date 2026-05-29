const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function attachTilt(el) {
  const maxRotate = Number(el.dataset.tiltMaxRotate ?? 12);
  const maxLift = Number(el.dataset.tiltLift ?? 10);
  const perspective = Number(el.dataset.tiltPerspective ?? 900);

  el.style.transformStyle = "preserve-3d";
  el.style.willChange = "transform";

  const onMove = (ev) => {
    const rect = el.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width; // 0..1
    const y = (ev.clientY - rect.top) / rect.height; // 0..1

    const dx = clamp(x * 2 - 1, -1, 1);
    const dy = clamp(y * 2 - 1, -1, 1);

    const rotateY = dx * maxRotate;
    const rotateX = -dy * maxRotate;

    el.style.transform = `perspective(${perspective}px) translateY(-${maxLift}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const onLeave = () => {
    el.style.transform = "";
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);

  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
    el.style.transform = "";
  };
}

export function initTilt3D(root = document) {
  if (prefersReducedMotion()) return () => {};

  const elements = Array.from(root.querySelectorAll("[data-tilt3d]"));
  const cleanups = elements.map((el) => attachTilt(el));
  return () => cleanups.forEach((fn) => fn());
}

