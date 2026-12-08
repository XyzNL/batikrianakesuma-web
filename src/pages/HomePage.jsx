import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function HomePage() {
  const { setIsChatOpen } = useCart();
  const featured = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* 1. Hero Full-Bleed Split Editorial */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[620px] lg:min-h-[680px]">
          {/* Kolom Kiri (Teks & CTA) */}
          <div className="order-2 lg:order-1 flex flex-col justify-between px-6 sm:px-12 lg:px-20 py-12 lg:py-16">
            <div className="my-auto py-4 lg:py-8 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A746C]">
                Warisan yang Terus Hidup
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] leading-[1.1] text-[#1A1A1A] font-normal">
                Warisan indah.
                <br />
                Pesona masa kini.
              </h1>
              <p className="text-sm sm:text-[15px] text-[#6B6560] leading-relaxed max-w-sm">
                Batik Solo dalam siluet modern, untuk setiap momen istimewa
                Anda.
              </p>
              <div className="pt-3">
                <Link
                  to="/katalog"
                  className="group inline-flex items-center justify-center gap-3 bg-[#1A1A1A] text-white px-9 py-4 text-xs sm:text-[13px] tracking-wide hover:bg-[#B8924A] transition-colors min-h-[48px]"
                >
                  <span>Jelajahi koleksi</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C867E] pt-8">
              01 / The Heritage Collection
            </p>
          </div>

          {/* Kolom Kanan (Visual Portrait Full-Height) */}
          <div className="order-1 lg:order-2 relative bg-[#EAE4D8] min-h-[420px] lg:min-h-full overflow-hidden flex items-end justify-center">
            <img
              src={PRODUCTS[0].images[0]}
              alt="Koleksi Batik Riana Kesuma"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.24em] text-[#6B6560] bg-[#EAE4D8]/75 backdrop-blur-xs px-3 py-1 whitespace-nowrap">
              Sutra Pilihan · Keterampilan Solo
            </span>
          </div>
        </div>
      </section>

      {/* 2. Keanggunan Pilihan (Latar Putih) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A746C]">
                Dipilih untuk Anda
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A] mt-2 font-normal">
                Keanggunan pilihan
              </h2>
            </div>
            <Link
              to="/katalog"
              className="group inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#F1ECE2] text-[#1A1A1A] px-6 py-3 text-xs tracking-wide transition-colors self-start sm:self-auto min-h-[44px]"
            >
              <span>Lihat semua</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Cerita Kami (Split 2 Kolom Editorial -> mengarah ke /about-us) */}
      <section id="cerita-kami" className="bg-[#FAF8F5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A746C]">
              Dari Solo, dengan Cinta
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.15] text-[#1A1A1A] mt-4 font-normal">
              Lebih dari kain.
              <br />
              Sebuah warisan.
            </h2>
          </div>

          <div className="space-y-8 max-w-lg">
            <p className="text-sm sm:text-[15px] text-[#6B6560] leading-[1.85]">
              Setiap motif menyimpan cerita. Setiap helai meneruskan
              keterampilan tangan yang diwariskan dengan penuh ketekunan. Kami
              merawatnya dalam siluet yang dekat dengan kehidupan Anda hari ini.
            </p>
            <Link
              to="/about-us"
              className="group inline-flex items-center justify-center gap-3 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-[#1A1A1A] px-9 py-4 text-xs sm:text-[13px] tracking-wide transition-colors min-h-[48px]"
            >
              <span>Kenali cerita kami</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Konsultasi (Split Kiri–Kanan, menyatu langsung ke Footer) */}
      <section id="konsultasi" className="bg-[#F2EDE4] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-4">
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1A1A] font-normal">
              Temukan yang paling Anda.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#6B6560] max-w-md leading-relaxed">
              Biarkan Riana membantu memilih batik untuk momen istimewa Anda.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="group inline-flex items-center justify-center gap-3 bg-white border border-[#E2DCD0] hover:border-[#1A1A1A] text-[#1A1A1A] px-10 py-4 text-xs sm:text-[13px] tracking-wide transition-colors min-h-[50px] self-start lg:self-auto cursor-pointer"
          >
            <span>Konsultasi dengan Riana</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
}
