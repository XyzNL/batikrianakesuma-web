import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../data/products";

const formatAngka = (num) => new Intl.NumberFormat("id-ID").format(num);

export default function CartPage() {
  const {
    items,
    subtotal,
    discount,
    promoCode,
    updateQuantity,
    removeFromCart,
    applyPromo,
    setIsChatOpen,
  } = useCart();

  const total = subtotal - discount;
  const isPromoActive = promoCode === "RIANA10";

  const handleTogglePromo = () => {
    if (isPromoActive) {
      applyPromo("");
    } else {
      applyPromo("RIANA10");
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF8F5]">
        <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-5">
          <div className="w-16 h-16 bg-white border border-[#E8E3DC] mx-auto flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-[#B8924A] stroke-[1.5]" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C867E]">
            Pilihan Personal Anda
          </p>
          <h1 className="font-editorial text-4xl font-normal text-[#1A1A1A]">
            Tas belanja masih kosong
          </h1>
          <p className="text-sm text-[#6B6560] leading-relaxed">
            Jelajahi koleksi batik sutra kami untuk menemukan potongan yang
            sesuai dengan momen istimewa Anda.
          </p>
          <div className="pt-2">
            <Link
              to="/katalog"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#181818] text-white text-xs sm:text-[13px] tracking-wide hover:bg-[#B8924A] transition-colors min-h-[48px]"
            >
              Jelajahi koleksi <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-10 lg:pt-12 pb-20 lg:pb-24">
        <div className="mb-8 lg:mb-10 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C867E]">
            Pilihan Personal Anda
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A] font-normal">
            Tas belanja
          </h1>
          <p className="text-sm text-[#6B6560]">
            Selangkah lebih dekat pada keanggunan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_410px] gap-10 lg:gap-16 items-start">
          <div className="space-y-12">
            <div className="border-t border-[#E5DFD5] divide-y divide-[#E5DFD5]">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="py-6 sm:py-7 flex flex-row gap-4 sm:gap-6 items-start"
                >
                  <Link
                    to={`/produk/${item.id}`}
                    className="w-24 sm:w-32 aspect-[3/4] bg-[#EAE4D8] overflow-hidden flex-shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-2">
                    <Link
                      to={`/produk/${item.id}`}
                      className="text-base sm:text-xl font-normal text-[#1A1A1A] hover:text-[#B8924A] transition-colors block leading-snug"
                    >
                      {item.name}
                    </Link>

                    <p className="text-xs text-[#7A746C] flex items-center gap-2.5">
                      <span>{item.color}</span>
                      <span>/</span>
                      <span className="text-[#1A1A1A] font-medium">
                        {item.size}
                      </span>
                    </p>

                    <p className="text-sm text-[#1A1A1A] pt-0.5">
                      {formatRupiah(item.price)}
                    </p>

                    <div className="pt-2.5 inline-flex flex-col items-center sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          aria-label="Kurangi jumlah"
                          className="w-9 h-9 border border-[#E5DFD5] bg-transparent hover:border-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5 text-[#1A1A1A]" />
                        </button>
                        <span className="w-6 text-center text-sm text-[#1A1A1A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          aria-label="Tambah jumlah"
                          className="w-9 h-9 border border-[#E5DFD5] bg-transparent hover:border-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#1A1A1A]" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-xs text-[#1A1A1A] sm:text-[#6B6560] hover:text-[#B8924A] transition-colors py-1 px-2 cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden lg:block bg-[#EFEAE0] px-9 py-8 space-y-5">
              <h2 className="font-editorial text-[28px] text-[#1A1A1A] font-normal">
                Ragu dengan ukurannya?
              </h2>
              <button
                type="button"
                onClick={() => setIsChatOpen(true)}
                className="inline-flex items-center justify-center gap-3 bg-white border border-[#E5DFD5] hover:border-[#1A1A1A] text-[#1A1A1A] px-9 py-3.5 text-[13px] tracking-wide transition-colors min-h-[46px] cursor-pointer"
              >
                Konsultasi dengan Riana
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-5 lg:sticky lg:top-28">
            <aside className="bg-white p-6 sm:p-8 space-y-6">
              <h2 className="font-editorial text-2xl sm:text-[26px] text-[#1A1A1A] font-normal">
                Ringkasan pesanan
              </h2>

              <button
                type="button"
                onClick={handleTogglePromo}
                className={`w-full py-3.5 px-4 border text-xs tracking-wide flex items-center justify-center gap-2.5 transition-colors min-h-[46px] cursor-pointer ${
                  isPromoActive
                    ? "bg-[#FAF8F5] border-[#B8924A] text-[#1A1A1A]"
                    : "bg-[#FAF8F5] border-[#E5DFD5] text-[#1A1A1A] hover:border-[#1A1A1A]"
                }`}
              >
                <span>Kode promo</span>
                <span className="font-medium">RIANA10</span>
                {isPromoActive ? (
                  <span className="inline-flex items-center gap-1 text-[#B8924A]">
                    <Check className="w-3.5 h-3.5" />
                    <X className="w-3 h-3 text-[#6B6560] ml-1" />
                  </span>
                ) : (
                  <Plus className="w-3.5 h-3.5 text-[#6B6560]" />
                )}
              </button>

              <div className="space-y-3.5 text-sm">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                  <span className="text-[#6B6560]">Subtotal</span>
                  <span className="text-[#1A1A1A]">Rp</span>
                  <span className="text-right text-[#1A1A1A]">
                    {formatAngka(subtotal)}
                  </span>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                  <span className="text-[#6B6560]">Diskon (Rp)</span>
                  <span
                    className={
                      discount > 0 ? "text-emerald-700" : "text-[#1A1A1A]"
                    }
                  >
                    Rp
                  </span>
                  <span
                    className={`text-right ${
                      discount > 0 ? "text-emerald-700" : "text-[#1A1A1A]"
                    }`}
                  >
                    {discount > 0 ? `- ${formatAngka(discount)}` : "0"}
                  </span>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                  <span className="text-[#6B6560]">Pengiriman</span>
                  <span className="text-[#1A1A1A]">Rp</span>
                  <span className="text-right text-[#1A1A1A]">0</span>
                </div>

                <div className="border-t border-[#E5DFD5] pt-4 grid grid-cols-[1fr_auto_1fr] items-center">
                  <span className="text-[#6B6560]">Total</span>
                  <span className="text-[#1A1A1A] font-medium">Rp</span>
                  <span className="text-right text-[#1A1A1A] font-medium">
                    {formatAngka(total)}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to="/checkout"
                  className="w-full min-h-[50px] bg-[#181818] text-white text-xs sm:text-[13px] tracking-wide hover:bg-[#B8924A] transition-colors flex items-center justify-center gap-2.5"
                >
                  Lanjut ke checkout <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <p className="text-[11px] text-[#8C867E]">
                  Transaksi aman · Dikemas dengan hati
                </p>
              </div>
            </aside>

            <Link
              to="/katalog"
              className="lg:hidden w-full min-h-[48px] border border-[#E5DFD5] bg-transparent hover:border-[#1A1A1A] text-xs sm:text-[13px] text-[#1A1A1A] tracking-wide flex items-center justify-center transition-colors"
            >
              Lanjutkan belanja
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
