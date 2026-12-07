/**
 * Smoothly scrolls to a target element ID, accounting for sticky header height.
 */
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  target.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}
