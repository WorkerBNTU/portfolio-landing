export function initAccordion(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.addEventListener('click', (event) => {
    const header = event.target.closest('.accordion-header');
    if (!header || !container.contains(header)) return;

    const item = header.closest('.accordion-item');
    const panel = item.querySelector('.accordion-panel');
    const isActive = header.classList.contains('active');

    container.querySelectorAll('.accordion-header').forEach((h) => {
      h.classList.remove('active');
      const p = h.closest('.accordion-item').querySelector('.accordion-panel');
      p.classList.remove('show');
      p.style.maxHeight = '';
    });

    if (!isActive) {
      header.classList.add('active');
      panel.classList.add('show');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
}
