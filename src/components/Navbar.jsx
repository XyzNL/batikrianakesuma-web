import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { PRODUCTS, formatRupiah } from "../data/products";

export default function Navbar() {
  const {
    totalItems,
    wishlist,
    toggleWishlist,
    setIsChatOpen,
    isWishlistOpen,
    setIsWishlistOpen,
  } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.motif.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSelectProduct = (id) => {
    setSearchOpen(false);
    setIsWishlistOpen(false);
    setQuery("");
    navigate(`/produk/${id}`);
  };

  const handleGoToSection = (sectionId) => {
    setDrawerOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur border-b border-[#E8E3DC]/70">
        {/* Announcement Bar */}
        <div className="bg-[#181818] text-[#FAF8F5]/85 text-[10px] sm:text-[11px] tracking-[0.22em] text-center py-2 px-4 uppercase">
          Warisan Solo, untuk Setiap Generasi
        </div>

        {/* Main Navbar */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-[72px] lg:h-20 flex items-center justify-between gap-2">
          {/* Grup Kiri: Hamburger (Desktop & Mobile) + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="min-w-[40px] min-h-[40px] -ml-1.5 flex items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>

            <Link to="/" className="flex flex-col leading-none">
              <span className="font-editorial text-[20px] sm:text-2xl lg:text-[26px] tracking-wide text-[#B8924A] whitespace-nowrap">
                Riana Kesuma
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.26em] text-[#6B6560] uppercase mt-1">
                Batik · Solo
              </span>
            </Link>
          </div>

          {/* Navigasi Tengah (Desktop) */}
          <nav className="hidden lg:flex items-center gap-10 text-[13px] tracking-wide text-[#1A1A1A]">
            <Link
              to="/katalog"
              className="hover:text-[#B8924A] transition-colors"
            >
              Koleksi Wanita
            </Link>
            <Link
              to="/about-us"
              className="hover:text-[#B8924A] transition-colors"
            >
              About Us
            </Link>
            <button
              type="button"
              onClick={() => handleGoToSection("konsultasi")}
              className="hover:text-[#B8924A] transition-colors cursor-pointer"
            >
              Konsultasi
            </button>
          </nav>

          {/* Grup Ikon Kanan */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            {/* Tombol Bulat Emas Asisten Riana */}
            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              aria-label="Buka Asisten Riana"
              className="order-1 lg:order-4 mr-1 lg:mr-0 lg:ml-1.5 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-[#B08D4A] text-white flex items-center justify-center hover:bg-[#99783B] transition-colors shadow-sm cursor-pointer flex-shrink-0"
            >
              <MessageSquare className="w-[18px] h-[18px] stroke-[1.8]" />
            </button>

            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari koleksi batik"
              className="order-2 lg:order-1 min-w-[40px] min-h-[40px] lg:min-w-[42px] lg:min-h-[42px] flex items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.6]" />
            </button>

            {/* Wishlist (Desktop) */}
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Buka Wishlist"
              className="hidden lg:flex lg:order-2 relative min-w-[42px] min-h-[42px] items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 w-4 h-4 rounded-full bg-[#1A1A1A] text-white text-[10px] font-medium flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Tas Belanja */}
            <Link
              to="/keranjang"
              aria-label="Tas belanja"
              className="order-3 relative min-w-[40px] min-h-[40px] lg:min-w-[42px] lg:min-h-[42px] flex items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
              <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1A1A1A] text-white text-[10px] font-medium flex items-center justify-center">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation Drawer (Desktop & Mobile) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/45 animate-fade-in"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-[88vw] max-w-[360px] bg-[#FAF8F5] h-full px-7 sm:px-8 py-8 flex flex-col justify-between overflow-y-auto shadow-2xl animate-slide-left">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-editorial text-[26px] sm:text-[28px] leading-tight text-[#1A1A1A] font-normal">
                  Batik Riana Kesuma
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu"
                  className="min-w-[36px] min-h-[36px] -mr-2 -mt-1 flex items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.6]" />
                </button>
              </div>

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C867E] mt-5">
                Dari Solo, dengan Cinta
              </p>

              <nav className="mt-10 pl-2 flex flex-col gap-7 text-[15px] text-[#1A1A1A]">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="group inline-flex items-center gap-2.5 hover:text-[#B8924A] transition-colors"
                >
                  <span>Beranda</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/katalog"
                  onClick={() => setDrawerOpen(false)}
                  className="group inline-flex items-center gap-2.5 hover:text-[#B8924A] transition-colors"
                >
                  <span>Koleksi Wanita</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/about-us"
                  onClick={() => setDrawerOpen(false)}
                  className="group inline-flex items-center gap-2.5 hover:text-[#B8924A] transition-colors"
                >
                  <span>About Us</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setIsWishlistOpen(true);
                  }}
                  className="group inline-flex items-center gap-2.5 text-left hover:text-[#B8924A] transition-colors cursor-pointer"
                >
                  <span>Wishlist</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <Link
                  to="/keranjang"
                  onClick={() => setDrawerOpen(false)}
                  className="group inline-flex items-center gap-2.5 hover:text-[#B8924A] transition-colors"
                >
                  <span>Tas Belanja</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </nav>
            </div>

            <div className="pt-10 space-y-8">
              {/* Garis Pemisah + Tombol Kontak Berikon */}
              <div className="border-t border-[#BFB6A8] pt-6 space-y-3">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="group w-full min-h-[50px] px-4 border border-[#DFD8CC] hover:border-[#1A1A1A] flex items-center gap-3 text-sm text-[#1A1A1A] transition-colors"
                >
                  <MessageCircle className="w-[18px] h-[18px] stroke-[1.6] text-[#1A1A1A]" />
                  <span>WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="tel:+62215551234"
                  className="group w-full min-h-[50px] px-4 border border-[#DFD8CC] hover:border-[#1A1A1A] flex items-center gap-3 text-sm text-[#1A1A1A] transition-colors"
                >
                  <Phone className="w-[18px] h-[18px] stroke-[1.6] text-[#1A1A1A]" />
                  <span>Telepon</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              <p className="font-editorial text-[26px] leading-[1.22] text-[#1A1A1A] font-normal pb-1">
                Merawat warisan.
                <br />
                Merayakan perempuan.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Wishlist Anda */}
      {isWishlistOpen && (
        <div
          onClick={() => setIsWishlistOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-3 sm:p-6 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] w-full max-w-md h-[88vh] sm:h-[640px] max-h-[90vh] px-6 sm:px-8 py-7 flex flex-col justify-between shadow-2xl border border-[#E8E3DC] animate-slide-up"
          >
            {/* Header & Daftar Item */}
            <div className="flex flex-col flex-1 min-h-0">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-editorial text-[30px] sm:text-[34px] leading-tight text-[#1A1A1A] font-normal">
                  Wishlist Anda
                </h2>
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(false)}
                  aria-label="Tutup wishlist"
                  className="min-w-[36px] min-h-[36px] -mr-2 flex items-center justify-center text-[#1A1A1A] hover:text-[#B8924A] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.6]" />
                </button>
              </div>

              <p className="text-xs sm:text-[13px] text-[#7A746C] mt-4">
                Simpan pilihan yang ingin Anda kenakan nanti.
              </p>

              {/* Daftar Produk Tersimpan */}
              <div className="flex-1 overflow-y-auto mt-7 -space-y-px pr-0.5">
                {wishlistedProducts.length === 0 ? (
                  <div className="border border-[#DFD8CC] px-5 py-6 text-xs text-[#7A746C] leading-relaxed">
                    Belum ada koleksi di wishlist Anda. Ketuk ikon hati pada
                    produk untuk menyimpannya di sini.
                  </div>
                ) : (
                  wishlistedProducts.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectProduct(item.id)}
                        className="flex-1 text-left border border-[#DFD8CC] hover:border-[#1A1A1A] hover:relative hover:z-10 px-4 py-4 transition-colors cursor-pointer"
                      >
                        <p className="text-sm text-[#1A1A1A] font-normal">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B6560] mt-2.5">
                          {formatRupiah(item.price)}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        aria-label={`Hapus ${item.name} dari wishlist`}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#1A1A1A] hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5 stroke-[1.6]" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Tombol CTA Bawah */}
            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setIsWishlistOpen(false);
                  navigate("/katalog");
                }}
                className="group w-full min-h-[52px] px-5 bg-[#181818] hover:bg-[#B8924A] text-white text-xs sm:text-[13px] tracking-wide flex items-center justify-start gap-2.5 transition-colors cursor-pointer"
              >
                <span>Jelajahi koleksi</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Search Overlay */}
      {searchOpen && (
        <div
          onClick={() => {
            setSearchOpen(false);
            setQuery("");
          }}
          className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-16 sm:pt-24 px-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-xl shadow-2xl border border-[#E8E3DC] overflow-hidden animate-fade-up"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E8E3DC]">
              <Search className="w-5 h-5 text-[#6B6560]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari koleksi batik, motif, atau kategori (Outer, Gaun, Blus)..."
                className="w-full text-sm focus:outline-none py-1.5"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
                aria-label="Tutup pencarian"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#6B6560] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-4">
              {!query.trim() ? (
                <p className="text-xs text-[#6B6560]">
                  Ketik kata kunci seperti{" "}
                  <span className="font-medium text-[#1A1A1A]">
                    Golden Silk
                  </span>
                  ,{" "}
                  <span className="font-medium text-[#1A1A1A]">Monochrome</span>
                  , atau{" "}
                  <span className="font-medium text-[#1A1A1A]">Gown</span>.
                </p>
              ) : searchResults.length === 0 ? (
                <p className="text-sm text-[#6B6560] py-4 text-center">
                  Tidak ditemukan produk untuk &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="divide-y divide-[#E8E3DC]">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectProduct(item.id)}
                      className="w-full py-3 flex items-center gap-3 text-left hover:bg-[#FAF8F5] px-2 transition-colors cursor-pointer"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-12 h-16 object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#1A1A1A]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B6560]">
                          {item.category}
                        </p>
                        <p className="text-xs font-semibold text-[#B8924A] mt-0.5">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
