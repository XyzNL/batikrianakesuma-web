import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Heart,
  MessageCircle,
  Ruler,
  X,
} from "lucide-react";
import { PRODUCTS, SIZE_CHART, formatRupiah } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, wishlist, toggleWishlist } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const recommendations = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    4,
  );
  const isWishlisted = wishlist.includes(product.id);

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState("M");
  const [openAccordion, setOpenAccordion] = useState("detail");
  const [sizeModalOpen, setSizeModalOpen] = useState(false);

  // Gunakan tiga foto pertama, atau buat tampilan tambahan dari foto yang ada.
  const gallerySlides =
    product.images.length >= 3
      ? product.images.slice(0, 3).map((src, idx) => ({
          src,
          alt: `${product.name} - tampilan ${idx + 1}`,
          imgClass:
            idx === 2
              ? "w-full h-full object-contain"
              : "w-full h-full object-cover object-top",
        }))
      : [
          {
            src: product.images[0],
            alt: `${product.name} - tampilan busana`,
            imgClass:
              "w-full h-full object-cover object-[50%_72%] scale-[1.28]",
          },
          {
            src: product.images[1] || product.images[0],
            alt: `${product.name} - detail motif batik`,
            imgClass:
              "w-full h-full object-cover object-[48%_46%] scale-[2.15]",
          },
          {
            src: product.images[0],
            alt: `${product.name} - tampilan utuh`,
            imgClass: "w-full h-full object-contain",
          },
        ];

  useEffect(() => {
    setActiveSlide(0);
    setSelectedColor(product.colors[0].name);
    setSelectedSize("M");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, 1);
  };

  const currentSlide = gallerySlides[activeSlide] || gallerySlides[0];

  return (
    <div className="bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-8 pb-28 lg:pb-24">
        <Link
          to="/katalog"
          className="inline-flex items-center gap-2 text-xs text-[#6B6560] hover:text-[#1A1A1A] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Koleksi wanita
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="bg-[#EFEAE0]">
            <div className="relative aspect-[3/4] bg-[#EFEAE0] overflow-hidden">
              <img
                key={`${product.id}-${activeSlide}`}
                src={currentSlide.src}
                alt={currentSlide.alt}
                className={`${currentSlide.imgClass} transition-transform duration-500 ease-out animate-fade-in`}
              />

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, { openOnAdd: true })}
                aria-label={`Simpan ${product.name} ke wishlist`}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-xs hover:bg-white transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 stroke-[1.7] transition-transform duration-200 active:scale-90 ${
                    isWishlisted
                      ? "fill-[#1A1A1A] text-[#1A1A1A]"
                      : "text-[#1A1A1A]"
                  }`}
                />
              </button>
            </div>

            <div className="py-4 flex items-center justify-center gap-3.5">
              {gallerySlides.map((_, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Lihat tampilan ${idx + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className="relative w-8 h-8 rounded-full bg-white text-xs font-normal text-[#1A1A1A] flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.06)] hover:text-[#B8924A] transition-colors cursor-pointer"
                  >
                    <span>{idx + 1}</span>
                    {isActive && (
                      <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#B8924A]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-7 lg:sticky lg:top-28">
            <div className="space-y-2.5 border-b border-[#E5DFD5] pb-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C867E]">
                {(product.fabric || "Sutra").toUpperCase()} ·{" "}
                {product.category.toUpperCase()}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#1A1A1A] font-normal">
                {product.name}
              </h1>
              <p className="text-lg sm:text-xl font-normal text-[#1A1A1A] pt-1">
                {formatRupiah(product.price)}
              </p>
            </div>

            <p className="text-sm text-[#6B6560] leading-[1.8]">
              {product.description}
            </p>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A746C]">
                Warna:{" "}
                <span className="text-[#1A1A1A] font-medium ml-1">
                  {selectedColor}
                </span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    aria-label={`Pilih warna ${c.name}`}
                    className={`w-9 h-9 rounded-full border p-1 transition-colors cursor-pointer ${
                      selectedColor === c.name
                        ? "border-[#1A1A1A]"
                        : "border-[#E5DFD5] hover:border-[#8C867E]"
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A746C]">
                  Pilih Ukuran
                </p>
                <button
                  type="button"
                  onClick={() => setSizeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#6B6560] hover:text-[#1A1A1A] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" /> Panduan ukuran
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[46px] border text-xs sm:text-sm tracking-wide transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "bg-[#181818] text-white border-[#181818]"
                        : "bg-white text-[#1A1A1A] border-[#E5DFD5] hover:border-[#1A1A1A]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className="group w-full min-h-[52px] bg-[#181818] text-white text-xs sm:text-[13px] tracking-wide hover:bg-[#B8924A] transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Tambahkan ke tas</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                  `Halo Batik Riana Kesuma, saya ingin bertanya tentang ${product.name} warna ${selectedColor} ukuran ${selectedSize}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full min-h-[48px] border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-xs sm:text-[13px] tracking-wide text-[#1A1A1A] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#B8924A] stroke-[1.6]" />
                Tanya produk via WhatsApp
              </a>
            </div>

            <div className="border-t border-[#E5DFD5] divide-y divide-[#E5DFD5] pt-1">
              {[
                {
                  key: "detail",
                  title: "Detail produk",
                  content: `Bahan: ${product.material}. Motif: ${product.motif}.`,
                },
                {
                  key: "care",
                  title: "Perawatan",
                  content: product.care,
                },
                {
                  key: "shipping",
                  title: "Pengiriman & pengembalian",
                  content:
                    "Gratis ongkir reguler seluruh Indonesia (3–5 hari kerja). Pengembalian atau penukaran ukuran dapat dilakukan maksimal 7 hari sejak barang diterima dalam kondisi label utuh.",
                },
              ].map((section) => (
                <div key={section.key}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(
                        openAccordion === section.key ? "" : section.key,
                      )
                    }
                    className="w-full py-4 flex items-center justify-between text-xs sm:text-sm tracking-wide text-[#1A1A1A] text-left cursor-pointer"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6B6560] transition-transform duration-300 ${
                        openAccordion === section.key ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === section.key && (
                    <p className="pb-4 text-xs sm:text-sm text-[#6B6560] leading-relaxed animate-fade-in">
                      {section.content}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-20 pt-14 border-t border-[#E5DFD5]">
          <div className="mb-8 space-y-1.5">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C867E]">
              Lengkapi Koleksi Anda
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] font-normal">
              Rekomendasi untuk Anda
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {recommendations.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F5]/95 backdrop-blur border-t border-[#E5DFD5] px-5 py-3 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#7A746C]">
            Ukuran {selectedSize}
          </p>
          <p className="text-sm font-medium text-[#1A1A1A]">
            {formatRupiah(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 max-w-[220px] min-h-[46px] bg-[#181818] hover:bg-[#B8924A] text-white text-xs tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Tambah ke tas</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {sizeModalOpen && (
        <div
          onClick={() => setSizeModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] w-full max-w-md p-6 sm:p-8 space-y-5 border border-[#E5DFD5] shadow-2xl animate-slide-up"
          >
            <div className="flex items-start justify-between border-b border-[#E5DFD5] pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C867E]">
                  Batik Riana Kesuma
                </p>
                <h3 className="font-editorial text-2xl font-normal mt-1">
                  Panduan ukuran
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                aria-label="Tutup panduan ukuran"
                className="min-w-[36px] min-h-[36px] -mr-2 flex items-center justify-center text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.6]" />
              </button>
            </div>

            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5DFD5] text-[10px] uppercase tracking-wider text-[#7A746C]">
                  <th className="py-2.5 font-medium">Ukuran</th>
                  <th className="py-2.5 font-medium">Lingkar Dada</th>
                  <th className="py-2.5 font-medium">Panjang</th>
                  <th className="py-2.5 font-medium">Lengan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD5]/70">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="py-3 font-medium text-[#1A1A1A]">
                      {row.size}
                    </td>
                    <td className="py-3 text-[#6B6560]">{row.bust}</td>
                    <td className="py-3 text-[#6B6560]">{row.length}</td>
                    <td className="py-3 text-[#6B6560]">{row.sleeve}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="text-[11px] text-[#7A746C] leading-relaxed">
              Toleransi ukuran 1–2 cm karena proses pemotongan dan penjahitan
              tangan oleh pengrajin kami di Solo.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
