// =====================================================
// Armada dibaca dari folder src/content/armada/*.json
// (satu file = satu mobil, diedit lewat CMS /admin)
// =====================================================

const files = import.meta.glob('../content/armada/*.json', { eager: true });

export const categories = ['City Car', 'MPV', 'Premium MPV', 'Van'];

export const fleet = Object.entries(files)
  .map(([path, mod]) => ({
    slug: path.split('/').pop().replace('.json', ''),
    ...(mod.default ?? mod),
  }))
  .filter((x) => x.published !== false)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

export const formatRupiah = (n) => 'Rp' + Number(n).toLocaleString('id-ID');
