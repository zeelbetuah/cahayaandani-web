// =====================================================
// Paket tour dibaca dari folder src/content/paket-tour/*.json
// (satu file = satu paket, diedit lewat CMS /admin)
// =====================================================

const files = import.meta.glob('../content/paket-tour/*.json', { eager: true });

export const tourTypes = ['Day Trip', 'Full Day', 'Paket Menginap'];

export const tours = Object.entries(files)
  .map(([path, mod]) => ({
    slug: path.split('/').pop().replace('.json', ''),
    ...(mod.default ?? mod),
  }))
  .filter((x) => x.published !== false)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
