export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function handleSectionClick(event, id, onAfter) {
  event.preventDefault();
  onAfter?.(event);
  requestAnimationFrame(() => scrollToSection(id));
}
