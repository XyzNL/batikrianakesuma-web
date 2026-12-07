import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Package,
  Plus,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../data/products";

const formatAngka = (num) => new Intl.NumberFormat("id-ID").format(num);

const SAMPLE_ADDRESS = {
  nama: "Nadia Putri",
  email: "nadia.contoh@example.com",
  telepon: "0812 0000 1234",
  alamat: "Jl. Melati No. 12, Manahan",
  kota: "Surakarta, Jawa Tengah",
  kodePos: "57139",
};

const SHIPPING_METHODS = [
  { id: "reguler", name: "Reguler", eta: "3–5 hari kerja", cost: 0 },
  { id: "cepat", name: "Cepat", eta: "2–3 hari kerja", cost: 35000 },
  { id: "ekspres", name: "Ekspres", eta: "1–2 hari kerja", cost: 65000 },
];

const PAYMENT_METHODS = [
  { id: "va", name: "Virtual Account", desc: "BCA, Mandiri, BNI, BRI" },
  { id: "qris", name: "QRIS", desc: "Pindai melalui aplikasi pembayaran" },
  { id: "card", name: "Kartu Kredit / Debit", desc: "Visa dan Mastercard" },
];

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    discount,
    promoCode,
    applyPromo,
    clearCart,
    setIsChatOpen,
  } = useCart();

  const [step, setStep] = useState(1); // 1: alamat, 2: pengiriman, 3: pembayaran
  const [form, setForm] = useState({
    nama: "",
    email: "",
    telepon: "",
    alamat: "",
    kota: "",
    kodePos: "",
  });
  const [shippingId, setShippingId] = useState("reguler");
  const [paymentId, setPaymentId] = useState("va");
  const [errors, setErrors] = useState({});
  const [completedOrder, setCompletedOrder] = useState(null);
  const [trackModalOpen, setTrackModalOpen] = useState(false);

  const isPromoActive = promoCode === "RIANA10";
  const selectedShipping =
    SHIPPING_METHODS.find((s) => s.id === shippingId) || SHIPPING_METHODS[0];
  const selectedPayment =
    PAYMENT_METHODS.find((p) => p.id === paymentId) || PAYMENT_METHODS[0];
  const grandTotal = subtotal - discount + selectedShipping.cost;

  const handleTogglePromo = () => {
    if (isPromoActive) {
      applyPromo("");
    } else {
      applyPromo("RIANA10");
    }
  };

  const handleFillSample = () => {
    setForm(SAMPLE_ADDRESS);
    setErrors({});
  };

  const validateAddress = () => {
    const newErrors = {};
    const cleanPhone = form.telepon.replace(/[\s-]/g, "");

    if (!form.nama.trim()) newErrors.nama = "Nama lengkap wajib diisi.";
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Masukkan alamat email yang valid.";
    }
    if (!/^[0-9+]{9,15}$/.test(cleanPhone)) {
      newErrors.telepon = "Nomor WhatsApp harus berisi 9–15 digit angka.";
    }
    if (!form.alamat.trim()) newErrors.alamat = "Alamat lengkap wajib diisi.";
    if (!form.kota.trim()) newErrors.kota = "Kota / Kabupaten wajib diisi.";
    if (!form.kodePos.trim()) newErrors.kodePos = "Kode pos wajib diisi.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePrimaryAction = () => {
    if (step === 1) {
      if (!validateAddress()) return;
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (step === 2) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Buat pesanan simulasi.
    const orderNumber = `BRK-261207-${String(
      Math.floor(100 + Math.random() * 900),
    )}`;

    setCompletedOrder({
      orderNumber,
      customer: { ...form },
      items: [...items],
      subtotal,
      discount,
      shipping: selectedShipping,
      payment: selectedPayment,
      total: grandTotal,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (completedOrder) {
    return (
      <div>
        <section className="bg-[#FAF8F5] py-14 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-8">
            <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#7A746C]">
              <Check className="w-3.5 h-3.5 text-[#7A746C]" />
              Pesanan Berhasil Dibuat
            </p>

            <h1 className="font-editorial text-5xl sm:text-6xl leading-[1.1] text-[#1A1A1A] font-normal">
              Terima kasih.
              <br />
              Cerita baru menanti.
            </h1>

            <p className="text-xs tracking-[0.14em] text-[#6B6560] uppercase">
              No. Pesanan{" "}
              <span className="text-[#1A1A1A] font-medium ml-2">
                {completedOrder.orderNumber}
              </span>
            </p>

            <p className="text-sm text-[#6B6560] leading-relaxed max-w-md">
              Pilihan istimewa Anda sedang kami siapkan.
              <br />
              Rincian pesanan akan dikirim ke email Anda.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => setTrackModalOpen(true)}
                className="min-w-[200px] min-h-[50px] px-8 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-xs sm:text-[13px] text-[#1A1A1A] tracking-wide transition-colors cursor-pointer"
              >
                Lacak pesanan
              </button>
              <Link
                to="/"
                className="min-w-[220px] min-h-[50px] px-8 bg-[#181818] hover:bg-[#B8924A] text-white text-xs sm:text-[13px] tracking-wide transition-colors inline-flex items-center justify-center gap-2.5"
              >
                Kembali ke Beranda <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-xs text-[#7A746C] pt-2">
              Butuh bantuan?{" "}
              <button
                type="button"
                onClick={() => setIsChatOpen(true)}
                className="underline hover:text-[#1A1A1A] cursor-pointer"
              >
                Asisten Riana
              </button>{" "}
              selalu siap menemani.
            </p>

            <div className="pt-8 space-y-5">
              {completedOrder.items.map((item) => (
                <div key={item.cartKey} className="space-y-1.5">
                  <p className="text-base sm:text-lg text-[#1A1A1A]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#7A746C] flex items-center gap-6">
                    <span>
                      Ukuran{" "}
                      <span className="text-[#1A1A1A] ml-2">{item.size}</span>
                    </span>
                    <span>
                      Jumlah{" "}
                      <span className="text-[#1A1A1A] ml-2">
                        {item.quantity}
                      </span>
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-16 border-t border-[#E8E3DC]/60">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <h2 className="font-editorial text-3xl text-[#1A1A1A] font-normal mb-8">
              Ringkasan pembelian
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl text-sm">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C867E]">
                  Informasi Pengiriman
                </p>
                <p className="font-medium text-[#1A1A1A]">
                  {completedOrder.customer.nama}
                </p>
                <p className="text-[#6B6560] leading-relaxed">
                  {completedOrder.customer.alamat}
                  <br />
                  {completedOrder.customer.kota}{" "}
                  {completedOrder.customer.kodePos}
                  <br />
                  {completedOrder.customer.telepon} ·{" "}
                  {completedOrder.customer.email}
                </p>
                <p className="text-xs text-[#7A746C] pt-1">
                  Pengiriman: {completedOrder.shipping.name} (
                  {completedOrder.shipping.eta})
                </p>
                <p className="text-xs text-[#7A746C]">
                  Pembayaran: {completedOrder.payment.name} (Simulasi)
                </p>
              </div>

              <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#E5DFD5] pt-6 md:pt-0 md:pl-10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C867E]">
                  Rincian Pembayaran
                </p>
                <div className="flex justify-between">
                  <span className="text-[#6B6560]">Subtotal</span>
                  <span>{formatRupiah(completedOrder.subtotal)}</span>
                </div>
                {completedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Diskon (RIANA10)</span>
                    <span>- {formatRupiah(completedOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6B6560]">Pengiriman</span>
                  <span>
                    {completedOrder.shipping.cost === 0
                      ? "Gratis"
                      : formatRupiah(completedOrder.shipping.cost)}
                  </span>
                </div>
                <div className="flex justify-between font-medium text-base pt-3 border-t border-[#E5DFD5]">
                  <span>Total</span>
                  <span>{formatRupiah(completedOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {trackModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md p-7 space-y-6 border border-[#E5DFD5]">
              <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C867E]">
                    Status Pesanan
                  </p>
                  <h3 className="font-editorial text-2xl mt-1">
                    {completedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setTrackModalOpen(false)}
                  aria-label="Tutup status pesanan"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex gap-3.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-[#B8924A] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A]">
                      Pesanan berhasil dibuat
                    </p>
                    <p className="text-xs text-[#7A746C] mt-0.5">
                      Baru saja dikonfirmasi (mode simulasi)
                    </p>
                  </div>
                </div>
                <div className="flex gap-3.5 items-start opacity-60">
                  <Package className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Pengemasan butik Solo</p>
                    <p className="text-xs text-[#7A746C] mt-0.5">
                      Pemeriksaan kualitas &amp; pengemasan eksklusif
                    </p>
                  </div>
                </div>
                <div className="flex gap-3.5 items-start opacity-40">
                  <Truck className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      Dikirim via {completedOrder.shipping.name}
                    </p>
                    <p className="text-xs text-[#7A746C] mt-0.5">
                      Estimasi {completedOrder.shipping.eta}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF8F5]">
        <div className="max-w-lg mx-auto px-6 py-24 text-center space-y-5">
          <h1 className="font-editorial text-3xl font-normal">
            Belum ada item untuk checkout
          </h1>
          <Link
            to="/katalog"
            className="inline-flex px-8 py-4 bg-[#181818] text-white text-xs tracking-wide hover:bg-[#B8924A] transition-colors min-h-[48px] items-center"
          >
            Kembali ke Koleksi Wanita
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-24">
        <Link
          to="/keranjang"
          className="inline-flex items-center gap-2 text-xs text-[#6B6560] hover:text-[#1A1A1A] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Tas belanja
        </Link>

        <h1 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A] font-normal mb-10">
          Checkout
        </h1>

        <div className="grid grid-cols-3 gap-5 sm:gap-10 max-w-3xl mb-12">
          {[
            { num: 1, label: "Alamat" },
            { num: 2, label: "Pengiriman" },
            { num: 3, label: "Pembayaran" },
          ].map((item) => {
            const isActive = step === item.num;
            const isCompleted = step > item.num;

            return (
              <button
                key={item.num}
                type="button"
                disabled={item.num > step}
                onClick={() => item.num < step && setStep(item.num)}
                className={`text-left pb-3 border-b-2 transition-colors text-xs sm:text-sm ${
                  isActive
                    ? "border-[#B8924A] text-[#1A1A1A] font-medium"
                    : isCompleted
                      ? "border-[#E5DFD5] text-[#6B6560] hover:text-[#1A1A1A] cursor-pointer"
                      : "border-[#E5DFD5] text-[#8C867E] cursor-default"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-[#7A746C]" />
                  ) : (
                    <span>{item.num}</span>
                  )}
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_410px] gap-12 lg:gap-16 items-start">
          <div>
            {step === 1 && (
              <div className="space-y-7 max-w-3xl">
                <div className="space-y-1.5">
                  <h2 className="font-editorial text-3xl text-[#1A1A1A] font-normal">
                    Alamat pengiriman
                  </h2>
                  <p className="text-xs text-[#7A746C]">
                    Klik bidang atau tombol di bawah untuk mencoba alamat
                    contoh.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Nama lengkap
                    </label>
                    <input
                      type="text"
                      value={form.nama}
                      onChange={(e) =>
                        setForm({ ...form, nama: e.target.value })
                      }
                      placeholder="Nadia Putri"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.nama && (
                      <p className="text-xs text-red-600 mt-1">{errors.nama}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="nadia.contoh@example.com"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={form.telepon}
                      onChange={(e) =>
                        setForm({ ...form, telepon: e.target.value })
                      }
                      placeholder="0812 0000 1234"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.telepon && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.telepon}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Alamat lengkap
                    </label>
                    <input
                      type="text"
                      value={form.alamat}
                      onChange={(e) =>
                        setForm({ ...form, alamat: e.target.value })
                      }
                      placeholder="Jl. Melati No. 12, Manahan"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.alamat && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.alamat}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Kota / Kabupaten
                    </label>
                    <input
                      type="text"
                      value={form.kota}
                      onChange={(e) =>
                        setForm({ ...form, kota: e.target.value })
                      }
                      placeholder="Surakarta, Jawa Tengah"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.kota && (
                      <p className="text-xs text-red-600 mt-1">{errors.kota}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#6B6560] mb-1.5">
                      Kode pos
                    </label>
                    <input
                      type="text"
                      value={form.kodePos}
                      onChange={(e) =>
                        setForm({ ...form, kodePos: e.target.value })
                      }
                      placeholder="57139"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5DFD5] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    {errors.kodePos && (
                      <p className="text-xs text-red-600 mt-1">
                        {errors.kodePos}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleFillSample}
                    className="min-w-[260px] min-h-[46px] px-7 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-xs text-[#1A1A1A] tracking-wide transition-colors cursor-pointer"
                  >
                    Gunakan alamat contoh
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 max-w-3xl">
                <div className="space-y-1.5">
                  <h2 className="font-editorial text-3xl text-[#1A1A1A] font-normal">
                    Pilih pengiriman
                  </h2>
                  <p className="text-xs text-[#7A746C]">
                    Dikirim ke alamat pilihan Anda.
                  </p>
                  <p className="text-sm text-[#1A1A1A] pt-1">{form.alamat}</p>
                </div>

                <div className="space-y-3.5">
                  {SHIPPING_METHODS.map((ship) => {
                    const active = shippingId === ship.id;
                    return (
                      <button
                        key={ship.id}
                        type="button"
                        onClick={() => setShippingId(ship.id)}
                        className={`w-full text-left px-6 py-5 bg-white border flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          active
                            ? "border-[#E5DFD5] border-l-[3px] border-l-[#B8924A]"
                            : "border-[#E5DFD5] hover:border-[#B8924A]/60"
                        }`}
                      >
                        <div>
                          <p className="text-base text-[#1A1A1A]">
                            {ship.name}
                          </p>
                          <p className="text-xs text-[#7A746C] mt-1">
                            {ship.eta}
                          </p>
                        </div>
                        <span className="text-xs sm:text-sm text-[#1A1A1A] whitespace-nowrap">
                          {ship.cost === 0 ? "Gratis" : formatRupiah(ship.cost)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#1A1A1A] pt-2">
                  {selectedShipping.name} ·{" "}
                  {selectedShipping.cost === 0
                    ? "Gratis"
                    : formatRupiah(selectedShipping.cost)}
                </p>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center justify-center gap-2 min-w-[230px] min-h-[46px] px-7 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-xs text-[#1A1A1A] tracking-wide transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Ubah alamat
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 max-w-3xl">
                <div className="space-y-1.5">
                  <h2 className="font-editorial text-3xl text-[#1A1A1A] font-normal">
                    Metode pembayaran
                  </h2>
                  <p className="text-xs text-[#7A746C]">
                    Pilih cara pembayaran yang nyaman untuk Anda.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {PAYMENT_METHODS.map((pay) => {
                    const active = paymentId === pay.id;
                    return (
                      <button
                        key={pay.id}
                        type="button"
                        onClick={() => setPaymentId(pay.id)}
                        className={`w-full text-left px-6 py-5 bg-white border transition-colors cursor-pointer ${
                          active
                            ? "border-[#E5DFD5] border-l-[3px] border-l-[#B8924A]"
                            : "border-[#E5DFD5] hover:border-[#B8924A]/60"
                        }`}
                      >
                        <p className="text-base text-[#1A1A1A]">{pay.name}</p>
                        <p className="text-xs text-[#7A746C] mt-1">
                          {pay.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 space-y-2">
                  <p className="text-sm text-[#1A1A1A]">
                    {selectedPayment.name}
                  </p>
                  <p className="text-xs text-[#7A746C] leading-relaxed max-w-sm">
                    Simulasi prototipe: tidak ada pembayaran nyata atau data
                    kartu yang diproses.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center justify-center gap-2 min-w-[260px] min-h-[46px] px-7 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-xs text-[#1A1A1A] tracking-wide transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke pengiriman
                </button>
              </div>
            )}
          </div>

          <aside className="bg-white p-7 sm:p-8 space-y-6 lg:sticky lg:top-28">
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
                <span className="text-right text-[#1A1A1A]">
                  {formatAngka(selectedShipping.cost)}
                </span>
              </div>

              <div className="border-t border-[#E5DFD5] pt-4 grid grid-cols-[1fr_auto_1fr] items-center">
                <span className="text-[#6B6560]">Total</span>
                <span className="text-[#1A1A1A] font-medium">Rp</span>
                <span className="text-right text-[#1A1A1A] font-medium">
                  {formatAngka(grandTotal)}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className={`w-full min-h-[50px] bg-[#181818] text-white text-xs sm:text-[13px] tracking-wide hover:bg-[#B8924A] transition-colors flex items-center justify-center gap-2.5 cursor-pointer ${
                  step === 3 ? "border-l-[3px] border-l-[#B8924A]" : ""
                }`}
              >
                {step === 1 && (
                  <>
                    Lanjut ke pengiriman <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
                {step === 2 && (
                  <>
                    Lanjut ke pembayaran <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
                {step === 3 && (
                  <>
                    Bayar sekarang <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
              <p className="text-[11px] text-[#8C867E]">
                Transaksi aman · Dikemas dengan hati
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
