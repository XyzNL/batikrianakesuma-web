import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../data/products";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, { openOnAdd: true });
  };

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[3/4] bg-[#EAE4D8] overflow-hidden">
        <Link to={`/produk/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={`Simpan ${product.name} ke wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-xs hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.7] transition-transform duration-200 active:scale-90 ${
              isWishlisted ? "fill-[#1A1A1A] text-[#1A1A1A]" : "text-[#1A1A1A]"
            }`}
          />
        </button>
      </div>

      <Link to={`/produk/${product.id}`} className="mt-4 space-y-1.5">
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#8C867E]">
          {(product.fabric || "Sutra").toUpperCase()} ·{" "}
          {product.category.toUpperCase()}
        </p>
        <h3 className="text-sm sm:text-[15px] font-normal text-[#1A1A1A] group-hover:text-[#B8924A] transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm font-normal text-[#1A1A1A] pt-1">
          {formatRupiah(product.price)}
        </p>
      </Link>
    </div>
  );
}
