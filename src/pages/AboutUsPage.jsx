import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

const MISSION_ITEMS = [
  "Melestarikan keindahan dan nilai sejarah batik Indonesia melalui ketelitian motif dan kualitas pengerjaan tangan pengrajin Solo.",
  "Menghadirkan desain batik kontemporer yang nyaman, elegan, dan serbaguna untuk berbagai kesempatan.",
  "Mengembangkan ragam lini produk mulai dari Batik Apparel, Men’s Wear, Batik Custom Order, Batik Fabric, Kebaya, hingga Uniform Custom Order.",
];

export default function AboutUsPage() {
  const [logoError, setLogoError] = useState(false);
  const [founderImgError, setFounderImgError] = useState(false);

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. Seksi Gelap: Header About Us, Logo, & Kisah Merek (ID + EN) */}
      <section className="bg-[#191612] text-[#FAF8F5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-16 sm:pb-24">
          {/* Eyebrow & Judul */}
          <div className="space-y-4">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C8A45D]">
              Batik Riana Kesuma &nbsp;/&nbsp; Sejak 1997
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[64px] leading-[1.08] text-[#FAF8F5] font-normal">
              About Us
            </h1>
          </div>

          {/* Garis Pemisah Emas */}
          <div className="border-t border-[#C8A45D]/40 my-10 sm:my-12" />

          {/* Grid 3 Kolom Desktop / 1 Kolom Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1fr_1fr] gap-12 lg:gap-14 items-start">
            {/* Kolom 1: Logo & Tagline */}
            <div className="flex flex-col items-center lg:pt-4 text-center">
              {!logoError ? (
                <img
                  src={asset("logo-riana-kesuma.png")}
                  alt="Logo Batik Riana Kesuma"
                  onError={() => setLogoError(true)}
                  className="w-56 sm:w-64 lg:w-full max-w-[260px] h-auto object-contain"
                />
              ) : (
                <div className="py-4 px-2 flex flex-col items-center">
                  <span className="font-editorial italic text-lg text-[#E09B1B] self-start ml-2">
                    Batik
                  </span>
                  <span className="font-editorial italic text-4xl text-[#E09B1B] leading-none mt-0.5">
                    Riana Kesuma
                  </span>
                  <div className="w-full h-2.5 mt-3 border-y border-[#E09B1B]/80 bg-[#E09B1B]/20" />
                </div>
              )}

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C8A45D] mt-6">
                Comfort &nbsp;•&nbsp; Elegant &nbsp;•&nbsp; Classic
              </p>
            </div>

            {/* Kolom 2: Bahasa Indonesia */}
            <article className="space-y-5">
              <h2 className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                Bahasa Indonesia
              </h2>
              <div className="space-y-5 text-sm sm:text-[14.5px] text-[#E6E0D6] leading-[1.85] font-light">
                <p>
                  Batik Riana Kesuma adalah merek fashion yang didirikan pada
                  tahun 1997 di Solo oleh Riana Kusuma. Selama lebih dari dua
                  dekade, kami berkomitmen untuk melestarikan keindahan dan
                  nilai sejarah batik Indonesia.
                </p>
                <p>
                  Inspirasi kami berasal dari tradisi Jawa yang kaya dan
                  dinamis, serta ketenangan elemen-elemen penuh makna yang kami
                  rangkai secara detail ke dalam setiap pola batik. Kombinasi
                  antara warisan budaya dan desain kontemporer menciptakan gaya
                  sehari-hari yang serbaguna, cocok untuk berbagai kesempatan.
                </p>
                <p>
                  Awalnya, Batik Riana Kesuma hanya menjual kain batik. Pada
                  tahun 2006, kami berkembang dengan menghadirkan produk ready
                  to wear. Saat ini, kami menawarkan beragam produk, termasuk:
                  Batik Apparel, Men&rsquo;s Wear, Batik Custom Order, Batik
                  Fabric, Kebaya, Uniform Custom Order.
                </p>
              </div>
            </article>

            {/* Kolom 3: English */}
            <article className="space-y-5 pt-4 lg:pt-0 border-t border-[#C8A45D]/25 lg:border-t-0">
              <h2 className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                English
              </h2>
              <div className="space-y-5 text-sm sm:text-[14.5px] text-[#E6E0D6] leading-[1.85] font-light">
                <p>
                  Batik Riana Kesuma is a fashion brand founded in 1997 in Solo
                  by Riana Kusuma. For decades, it has been dedicated to
                  preserving the beauty and rich heritage of Indonesian batik.
                </p>
                <p>
                  Our inspiration is drawn from the dynamic and diverse
                  traditions of Javanese culture, infused with its soulful and
                  serene elements—beautifully woven into our intricate batik
                  patterns. This fusion of cultural heritage and contemporary
                  design results in versatile everyday styles that effortlessly
                  adapt to any occasion.
                </p>
                <p>
                  Batik Riana Kesuma began by selling batik fabrics and, in
                  2006, expanded into ready-to-wear products. Today, our
                  offerings include Batik Apparel, Men&rsquo;s Wear, Custom
                  Batik Orders, Batik Fabric, Kebaya, and Custom Uniform Orders.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Seksi Krem: Arah Kami (Visi & Misi) */}
      <section className="bg-[#FAF8F5] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#9A7B42] mb-5">
            Arah Kami
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14 items-start">
            {/* Visi */}
            <div className="border-t border-[#C8A45D]/70 pt-6 space-y-5">
              <h2 className="font-editorial text-4xl sm:text-[42px] text-[#1A1A1A] font-normal leading-tight">
                Visi
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5C564F] leading-[1.9]">
                Menjadi merek batik Indonesia yang melestarikan kekayaan budaya
                tradisi Jawa dalam wujud busana modern yang nyaman, elegan, dan
                klasik untuk setiap generasi.
              </p>
            </div>

            {/* Misi */}
            <div className="border-t border-[#C8A45D]/70 pt-6 space-y-5">
              <h2 className="font-editorial text-4xl sm:text-[42px] text-[#1A1A1A] font-normal leading-tight">
                Misi
              </h2>
              <ul className="space-y-4 text-sm sm:text-[15px] text-[#5C564F] leading-[1.85]">
                {MISSION_ITEMS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="text-xs text-[#B8924A] font-medium pt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Seksi Profil & Foto Pendiri */}
      <section className="bg-[#F2EDE4] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-16 items-center">
            {/* Foto Pendiri */}
            <div className="aspect-[3/4] bg-[#E5DEC9] overflow-hidden relative">
              {!founderImgError ? (
                <img
                  src={asset("founder.jpg")}
                  alt="Riana Kusuma — Pendiri Batik Riana Kesuma"
                  onError={() => setFounderImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center border border-[#D8D1C5]">
                  <span className="font-editorial text-2xl text-[#B8924A]">
                    Riana Kusuma
                  </span>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A746C] mt-3">
                    Simpan foto pendiri di public/images/founder.jpg
                  </p>
                </div>
              )}
            </div>

            {/* Profil Pendiri */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#9A7B42]">
                  Pendiri · Sejak 1997
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] text-[#1A1A1A] font-normal">
                  Riana Kusuma
                </h2>
                <p className="text-xs uppercase tracking-[0.18em] text-[#7A746C]">
                  Founder &amp; Creative Director · Solo
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#5C564F] leading-[1.85]">
                <p>
                  Mendirikan Batik Riana Kesuma di Solo pada tahun 1997, Riana
                  Kusuma memulai langkahnya dari kecintaan mendalam terhadap
                  kain batik tradisional Jawa sebelum memperluas karya menjadi
                  koleksi ready-to-wear pada tahun 2006.
                </p>
                <p>
                  Dengan prinsip <em>Comfort, Elegant, Classic</em>, setiap
                  koleksi dirancang agar warisan batik terasa dekat, nyaman
                  dikenakan, dan tetap berkelas di berbagai kesempatan.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/katalog"
                  className="group inline-flex items-center justify-center gap-3 bg-[#181818] hover:bg-[#B8924A] text-white px-9 py-4 text-xs sm:text-[13px] tracking-wide transition-colors min-h-[48px]"
                >
                  <span>Jelajahi koleksi</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
