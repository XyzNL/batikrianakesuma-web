import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Send, Sparkles, X } from "lucide-react";
import { useCart } from "../context/CartContext";

const QUICK_REPLIES = [
  "Carikan batik untuk acara formal",
  "Bantu pilih ukuran saya",
  "Bagaimana cara merawat sutra?",
];

function generateReply(input) {
  const q = input.toLowerCase();
  if (
    q.includes("formal") ||
    q.includes("acara") ||
    q.includes("gaun") ||
    q.includes("outer")
  ) {
    return {
      text: "Untuk acara formal atau jamuan resmi, kami merekomendasikan Golden Silk Batik Outer (Rp 2.450.000) atau Silk Monochrome Gown (Rp 3.950.000) berbahan sutra ATBM premium.",
      link: {
        to: "/produk/golden-silk-batik-outer",
        label: "Lihat Golden Silk Batik Outer →",
      },
    };
  }
  if (q.includes("ukuran") || q.includes("size") || q.includes("ld")) {
    return {
      text: "Ukuran kami tersedia dari S (LD 92 cm), M (LD 98 cm), L (LD 104 cm), hingga XL (LD 110 cm). Jika berada di antara dua ukuran, pilih satu tingkat lebih besar agar jatuhnya kain sutra tetap rileks.",
    };
  }
  if (q.includes("rawat") || q.includes("cuci") || q.includes("sutra")) {
    return {
      text: "Untuk busana batik sutra, disarankan dry clean atau cuci tangan lembut memakai lerak khusus batik. Jangan diperas dan jemur di tempat teduh tanpa paparan matahari langsung.",
    };
  }
  if (q.includes("promo") || q.includes("diskon")) {
    return {
      text: "Anda dapat menggunakan kode promo RIANA10 di halaman Tas Belanja untuk mendapatkan potongan 10%.",
    };
  }
  return {
    text: "Terima kasih atas pertanyaan Anda. Anda dapat menanyakan rekomendasi acara formal, panduan ukuran S–XL, perawatan kain sutra, atau menjelajahi langsung Koleksi Wanita kami.",
    link: { to: "/katalog", label: "Jelajahi Koleksi Wanita →" },
  };
}

export default function ChatWidget() {
  const { isChatOpen, setIsChatOpen } = useCart();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Selamat datang. Saya Riana, asisten pribadi Anda. Sedang mencari batik untuk momen apa hari ini?",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (isChatOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isChatOpen]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = generateReply(clean);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: clean },
      { sender: "bot", text: reply.text, link: reply.link },
    ]);
    setInput("");
  };

  if (!isChatOpen) return null;

  return (
    <div
      onClick={() => setIsChatOpen(false)}
      className="fixed inset-0 z-50 lg:inset-auto lg:bottom-6 lg:right-6 flex items-end lg:items-center justify-center bg-black/50 lg:bg-transparent animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[88vh] sm:h-[560px] lg:w-[380px] bg-white rounded-t-2xl lg:rounded-none shadow-2xl border border-[#E8E3DC] flex flex-col overflow-hidden animate-slide-up"
      >
        <div className="bg-[#181818] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#B08D4A] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <div>
              <p className="text-sm font-semibold">Asisten Riana</p>
              <p className="text-[11px] text-white/70">
                Online · Siap membantu Anda
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsChatOpen(false)}
            aria-label="Tutup Asisten Riana"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF8F5]">
          <p className="font-editorial text-lg text-[#1A1A1A]">
            Batik untuk momen Anda.
          </p>

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col animate-fade-up ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#181818] text-white"
                    : "bg-white border border-[#E8E3DC] text-[#1A1A1A]"
                }`}
              >
                <p>{msg.text}</p>
                {msg.link && (
                  <Link
                    to={msg.link.to}
                    onClick={() => setIsChatOpen(false)}
                    className="inline-block mt-2 text-xs font-semibold text-[#B8924A] underline"
                  >
                    {msg.link.label}
                  </Link>
                )}
              </div>
            </div>
          ))}

          <div className="pt-2 space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-[#6B6560]">
              Pertanyaan cepat
            </p>
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="w-full text-left text-xs px-3.5 py-2.5 bg-white border border-[#E8E3DC] hover:border-[#B8924A] transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3 bg-white border-t border-[#E8E3DC] flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanyakan tentang batik..."
            className="flex-1 text-sm px-3 py-2.5 border border-[#E8E3DC] focus:outline-none focus:border-[#B8924A]"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            className="w-11 h-11 bg-[#181818] text-white flex items-center justify-center hover:bg-[#B8924A] transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
