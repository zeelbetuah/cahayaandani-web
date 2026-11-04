// =====================================================
// DATA FAQ - dirapikan dari FAQ.md
// PERLU DIKONFIRMASI pemilik: jawaban masih bersifat umum (kata "umumnya").
// Sesuaikan dengan kebijakan asli CV Berkah Cahaya Andani, terutama:
// deposit, own risk, servis gratis, dan paket all-in korporat.
// (Nanti di Sesi 4 data ini dipindah ke CMS /admin)
// =====================================================

export const faqGroups = [
  {
    title: 'Umum & Pemesanan',
    items: [
      {
        q: 'Apa saja syarat sewa kendaraan harian lepas kunci (self-drive)?',
        a: 'Anda perlu menyiapkan KTP, SIM A yang masih berlaku, dan kartu identitas kerja/ID card. Kami juga melakukan verifikasi media sosial atau alamat domisili. Selain itu ada deposit jaminan yang dikembalikan setelah masa sewa selesai.',
      },
      {
        q: 'Apakah harga sewa sudah termasuk BBM, tol, dan parkir?',
        a: 'Umumnya belum. Tarif sewa harian maupun bulanan belum termasuk BBM, tol, parkir, dan tips pengemudi. Pengecualian berlaku untuk paket all-in khusus korporat.',
      },
    ],
  },
  {
    title: 'Durasi: Harian, Bulanan, Tahunan',
    items: [
      {
        q: 'Apa keuntungan paket sewa bulanan dibanding harian?',
        a: 'Biaya per hari menjadi jauh lebih hemat. Anda juga mendapat servis berkala di bengkel resmi tanpa biaya tambahan, serta jaminan unit pengganti jika kendaraan mengalami kendala mesin di perjalanan.',
      },
      {
        q: 'Bagaimana perawatan untuk sewa jangka panjang atau tahunan?',
        a: 'Penjadwalan servis rutin, penggantian suku cadang aus (ban, kampas rem), hingga perpanjangan STNK kami tanggung dan urus sepenuhnya.',
      },
    ],
  },
  {
    title: 'Risiko & Asuransi',
    items: [
      {
        q: 'Bagaimana jika terjadi kecelakaan atau kerusakan pada mobil sewaan?',
        a: 'Armada kami umumnya dilindungi asuransi All Risk atau Collision Damage Waiver (CDW). Penyewa biasanya hanya menanggung biaya risiko sendiri (own risk/bengkel fee) per kejadian. Ketentuan ini tidak berlaku jika ada unsur kelalaian hukum, misalnya mengemudi di bawah pengaruh alkohol atau melanggar rambu lalu lintas.',
      },
    ],
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    }))
  ),
};
