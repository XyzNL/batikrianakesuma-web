import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function CatalogPage() {
  const { setIsChatOpen } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("kategori") || "Semua";

  const [category, setCategory] = useState(
    CATEGORIES.includes(urlCategory) ? urlCategory : "Semua",
  );
  const [sortBy, setSortBy] = useState("pilihan");

  useEffect(() => {
    const paramCat = searchParams.get("kategori") || "Semua";
    if (CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === "Semua") {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: cat });
    }
  };

  const getCategoryCount = (cat) => {
    if (cat === "Semua") return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === cat).length;
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => category === "Semua" || p.category === category,
    ).sort((a, b) => {
      if (sortBy === "harga-asc") return a.price - b.price;
      if (sortBy === "harga-desc") return b.price - a.price;
      return 0;
    });
  }, [category, sortBy]);

  return (
    <div className="bg-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-20">
        <nav
          aria-label="Breadcrumb"
          className="text-[11px] text-[#8C867E] mb-8"
        >
          <Link to="/" className="hover:text-[#1A1A1A] transition-colors">
            Beranda
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#6B6560]">Koleksi wanita</span>
        </nav>

        <div className="mb-12 lg:mb-14 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C867E]">
            Koleksi Wanita
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A] font-normal leading-tight">
            Elegan, dengan karakter.
          </h1>
          <p className="text-sm text-[#6B6560] leading-relaxed max-w-md pt-1">
            Dari momen istimewa hingga keseharian.
            <br />
            Temukan batik yang bercerita tentang Anda.
          </p>
        </div>

        <div className="lg:hidden space-y-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2.5 text-xs tracking-wide whitespace-nowrap min-h-[40px] border transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#181818] text-white border-[#181818]"
                    : "bg-transparent text-[#1A1A1A] border-[#E5DFD5]"
                }`}
              >
                {cat} ({getCategoryCount(cat)})
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#7A746C]">
              {filteredProducts.length} produk · {category}
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Urutkan produk"
                className="appearance-none bg-transparent border border-[#E5DFD5] pl-3.5 pr-9 py-2 text-xs text-[#1A1A1A] min-h-[40px] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="pilihan">Pilihan Riana</option>
                <option value="harga-asc">Harga Terendah</option>
                <option value="harga-desc">Harga Tertinggi</option>
              </select>
              <ArrowDown className="w-3.5 h-3.5 text-[#6B6560] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[215px_1fr] gap-10 lg:gap-14 items-start">
          <aside className="hidden lg:block">
            <h2 className="font-editorial text-2xl text-[#1A1A1A] font-normal mb-5">
              Kategori
            </h2>

            <div className="flex flex-col gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full text-left px-4 py-3 text-xs tracking-wide border transition-colors cursor-pointer ${
                    category === cat
                      ? "bg-[#181818] text-white border-[#181818]"
                      : "bg-transparent text-[#1A1A1A] border-[#E5DFD5] hover:border-[#1A1A1A]"
                  }`}
                >
                  {cat} ({getCategoryCount(cat)})
                </button>
              ))}
            </div>

            <p className="text-[11px] text-[#7A746C] leading-relaxed mt-8">
              Batik sutra pilihan.
              <br />
              Dibuat dalam jumlah terbatas.
            </p>
          </aside>

          <div>
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-xs text-[#7A746C]">
                {filteredProducts.length} produk · {category}
              </p>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Urutkan produk"
                  className="appearance-none bg-transparent border border-[#E5DFD5] pl-4 pr-12 py-2.5 text-xs text-[#1A1A1A] min-w-[220px] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
                >
                  <option value="pilihan">Pilihan Riana</option>
                  <option value="harga-asc">Harga: Rendah ke Tinggi</option>
                  <option value="harga-desc">Harga: Tinggi ke Rendah</option>
                </select>
                <ArrowDown className="w-3.5 h-3.5 text-[#6B6560] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-7 gap-y-10 sm:gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-2 space-y-5">
          <p className="text-xs text-[#7A746C]">
            Anda telah melihat {filteredProducts.length} produk pilihan.
          </p>
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="inline-flex items-center gap-3 border border-[#D8D1C5] bg-transparent hover:border-[#1A1A1A] text-[#1A1A1A] px-7 py-3.5 text-xs sm:text-[13px] tracking-wide transition-colors min-h-[48px] cursor-pointer"
          >
            Butuh bantuan memilih?
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
