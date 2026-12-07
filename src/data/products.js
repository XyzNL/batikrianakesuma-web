const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const PRODUCTS = [
  {
    id: "golden-silk-batik-outer",
    name: "Golden Silk Batik Outer",
    category: "Outer",
    fabric: "Sutra",
    price: 2450000,
    featured: true,
    colors: [{ name: "Hitam Emas", hex: "#2B2418" }],
    sizes: ["S", "M", "L", "XL"],
    material:
      "100% Sutra ATBM (Alat Tenun Bukan Mesin) dengan lapisan furing lembut",
    motif: "Floral Sogan & Ornamen Emas Klasik",
    description:
      "Motif floral emas dan sogan di atas sutra hitam pekat. Siluet outer terbuka yang jatuh anggun untuk acara budaya, jamuan resmi, maupun momen istimewa.",
    care: "Cuci kering (dry clean) atau cuci tangan lembut menggunakan lerak khusus batik. Hindari memeras dan jemur di tempat teduh.",
    images: [img("golden-silk-outer.jpg")],
  },
  {
    id: "silk-monochrome-batik-long-outer",
    name: "Silk Monochrome Long Outer",
    category: "Outer",
    fabric: "Sutra",
    price: 2850000,
    featured: true,
    colors: [{ name: "Monokrom Hitam Putih", hex: "#262626" }],
    sizes: ["S", "M", "L", "XL"],
    material: "Sutra Halus Premium dengan tenunan rapat dan sejuk",
    motif: "Kontemporer Monokrom Parang & Geometris",
    description:
      "Long outer batik bernuansa monokrom modern yang mudah dipadukan dengan inner polos untuk tampilan formal maupun semi-formal.",
    care: "Disarankan dry clean. Setrika suhu rendah dari sisi dalam menggunakan kain pelapis.",
    images: [img("silk-monochrome-outer.jpg")],
  },
  {
    id: "silk-blue-batik-lace-long-outer",
    name: "Silk Blue Lace Long Outer",
    category: "Outer",
    fabric: "Sutra",
    price: 3150000,
    featured: true,
    colors: [{ name: "Biru Indigo Malam", hex: "#1E2D45" }],
    sizes: ["S", "M", "L", "XL"],
    material: "Kombinasi Sutra Batik Tulis & French Lace halus",
    motif: "Indigo Pesisir dengan Aksen Renda",
    description:
      "Perpaduan mewah batik sutra biru tua dan aksen renda halus di tepian lengan serta depan, memberikan dimensi tekstur yang eksklusif.",
    care: "Wajib dry clean untuk menjaga kehalusan renda dan kilau alami serat sutra.",
    images: [img("silk-blue-lace-outer.jpg")],
  },
  {
    id: "silk-monochrome-batik-gown",
    name: "Silk Monochrome Gown",
    category: "Gaun",
    fabric: "Sutra",
    price: 3950000,
    featured: true,
    colors: [{ name: "Gading Hitam", hex: "#D8D2C7" }],
    sizes: ["S", "M", "L", "XL"],
    material: "Sutra Baron & Furing Katun Jepang breathable",
    motif: "Sekar Jagad Monokrom Eksklusif",
    description:
      "Gaun panjang berpotongan A-line yang membingkai siluet secara elegan. Dirancang khusus untuk resepsi, gala dinner, dan acara kenegaraan.",
    care: "Dry clean saja. Simpan dalam posisi tergantung menggunakan cover kain katun.",
    images: [img("silk-monochrome-gown.jpg")],
  },
  {
    id: "silk-batik-blouse",
    name: "Silk Batik Blouse",
    category: "Blus",
    fabric: "Sutra",
    price: 1850000,
    featured: false,
    colors: [{ name: "Krem Sogan", hex: "#C8B08E" }],
    sizes: ["S", "M", "L", "XL"],
    material: "Sutra Crepe ringan dan tidak mudah kusut",
    motif: "Sogan Klasik Halus",
    description:
      "Blus batik potongan rileks dengan kerah Mandarin minimalis. Nyaman dikenakan seharian untuk rapat eksekutif maupun pertemuan keluarga.",
    care: "Cuci tangan dengan air dingin dan sabun lerak. Jangan gunakan pemutih.",
    images: [img("silk-batik-blouse.jpg")],
  },
  {
    id: "navy-long-outer-batik",
    name: "Navy Long Outer Batik",
    category: "Outer",
    fabric: "Sutra",
    price: 2650000,
    featured: false,
    colors: [{ name: "Navy Klasik", hex: "#1A2438" }],
    sizes: ["S", "M", "L", "XL"],
    material: "Katun Sutra Tenun Halus",
    motif: "Mega Mendung & Sulur Modern",
    description:
      "Long outer warna biru dongker berkarakter tegas dengan motif sulur kontemporer. Memberi kesan ramping dan berwibawa.",
    care: "Cuci lembut dengan lerak, keringkan di tempat teduh, dan setrika uap suhu rendah.",
    images: [img("navy-long-outer.jpg")],
  },
];

export const CATEGORIES = ["Semua", "Outer", "Gaun", "Blus"];

export const SIZE_CHART = [
  { size: "S", bust: "92 cm", length: "110 cm", sleeve: "54 cm" },
  { size: "M", bust: "98 cm", length: "112 cm", sleeve: "55 cm" },
  { size: "L", bust: "104 cm", length: "114 cm", sleeve: "56 cm" },
  { size: "XL", bust: "110 cm", length: "116 cm", sleeve: "57 cm" },
];

export const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
