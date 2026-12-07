import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Footer() {
  const { setIsChatOpen } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoToStory = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById("cerita-kami")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById("cerita-kami")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#181818] text-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr_0.8fr] gap-10 pb-16">
          <div className="space-y-3">
            <h3 className="font-editorial text-3xl text-[#FAF8F5] font-normal">
              Batik Riana Kesuma
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/65">
              Merawat warisan. Merayakan perempuan.
            </p>
          </div>

          <div className="flex flex-col gap-5 text-xs sm:text-sm text-[#FAF8F5]/80">
            <Link to="/katalog" className="hover:text-white transition-colors">
              Koleksi Wanita
            </Link>
            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="text-left hover:text-white transition-colors cursor-pointer"
            >
              Showroom &amp; bantuan
            </button>
            <a
              href="tel:+62215551234"
              className="hover:text-white transition-colors"
            >
              Telepon
            </a>
          </div>

          <div className="flex flex-col gap-5 text-xs sm:text-sm text-[#FAF8F5]/80">
            <button
              type="button"
              onClick={handleGoToStory}
              className="text-left hover:text-white transition-colors cursor-pointer"
            >
              Tentang kami
            </button>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/15 pt-7 space-y-1 text-xs text-[#FAF8F5]/60">
          <p>© 2026 Batik Riana Kesuma</p>
          <p className="text-[11px] text-[#FAF8F5]/40">
            Batik Solo · Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
