// ── MOUSE-TRACKING SPOTLIGHT GLOW ──
// Tracks mouse position inside every .glow-card and updates CSS vars --mx --my
// so the radial gradient spotlight follows the cursor precisely.

document.querySelectorAll('.glow-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });

  // Reset to center on leave so it fades gracefully
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
  });
});

// ── SCROLL FADE-IN ANIMATIONS ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

// ── IFRAME EXPAND / COLLAPSE ──
function toggleHeight(btn) {
  const iframe = btn.previousElementSibling;
  const isExpanded = iframe.style.height === '780px';
  iframe.style.height = isExpanded ? '500px' : '780px';
  btn.textContent = isExpanded ? '▼ Expand preview' : '▲ Collapse preview';
}

// ── WEB3 TAB SWITCHER ──
function showTab(btn, tabId) {
  // Deactivate all tabs and panels
  document.querySelectorAll('.w3-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.w3-panel').forEach(p => p.classList.add('hidden'));

  // Activate selected
  btn.classList.add('active');
  document.getElementById('tab-' + tabId).classList.remove('hidden');

  // Re-apply glow tracking to newly visible cards
  document.querySelectorAll('#tab-' + tabId + ' .glow-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
    });
  });
}