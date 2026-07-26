import React, { useEffect, useState } from "react";
import { Product } from "../types";
import { useEnquiry } from "../context/EnquiryContext";
import { formatEuro, formatRmb, generateSingleProductWhatsAppLink } from "../utils/formatters";
import {
  Eye,
  MessageCircle,
  Plus,
  Maximize2,
  Package,
} from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, openProductModal, openImageModal } = useEnquiry();
  const [imgError, setImgError] = useState(false);

  // Google AI Studio/Vite Fast Refresh can preserve a previous image-error state
  // after the asset URL has been corrected. Reset the fallback whenever the
  // product image URL changes so the browser actually retries the new asset.
  useEffect(() => {
    setImgError(false);
  }, [product.image]);

  const whatsappUrl = generateSingleProductWhatsAppLink(
    product.name,
    product.tier,
    product.chinaRmb,
    product.ddpEuropeRmb
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group">
      {/* Product Image Container */}
      <div className="relative aspect-square bg-slate-50 p-5 flex items-center justify-center overflow-hidden border-b border-slate-100">
        {/* Tier / Category Badge */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1">
          {product.tier && (
            <span
              className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider ${
                product.tier === "premium"
                  ? "bg-blue-900 text-blue-100"
                  : product.tier === "standard"
                  ? "bg-slate-800 text-slate-100"
                  : "bg-slate-600 text-slate-100"
              }`}
            >
              {product.tier}
            </span>
          )}
          <span className="text-[10px] font-bold uppercase px-2 py-1 rounded-md bg-white/90 text-slate-700 border border-slate-200">
            {product.category}
          </span>
        </div>

        {/* Zoom Button */}
        <button
          onClick={() => openImageModal(product.image, product.name)}
          className="absolute top-3 right-3 z-10 p-2 bg-white/80 hover:bg-white text-slate-700 rounded-full shadow-xs opacity-0 group-hover:opacity-100 transition-opacity"
          title="Click to enlarge image"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Image Rendering or Fallback */}
        {!imgError ? (
          <img
            key={product.image}
            src={product.image}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImgError(false)}
            onError={() => setImgError(true)}
            onClick={() => openProductModal(product)}
            className="w-full h-full object-contain cursor-pointer transform group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div
            onClick={() => openProductModal(product)}
            className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-100 rounded-lg cursor-pointer"
          >
            <Package className="w-10 h-10 text-slate-400 mb-2" />
            <span className="text-xs font-semibold text-slate-500">
              Product image being updated
            </span>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3
            onClick={() => openProductModal(product)}
            className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-slate-500 line-clamp-2">
            {product.description}
          </p>

          {/* Colours & MOQ info */}
          <div className="mt-3 flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-slate-500">Colours:</span>
              <span className="font-medium text-slate-800">
                {product.colours.join(", ")}
              </span>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md font-mono text-[11px]">
              <span className="text-slate-500">MOQ:</span>
              <span className="font-bold text-slate-900">{product.moq} pcs</span>
            </div>
          </div>
        </div>

        {/* Price Table (China vs DDP Europe) */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
          {/* China Price */}
          <div className="flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-600">China Price</div>
            <div className="text-right">
              <span className="text-sm font-black text-slate-900">
                {formatRmb(product.chinaRmb)}
              </span>
              <span className="text-xs font-bold text-indigo-700 ml-1.5">
                ({formatEuro(product.chinaRmb)}/unit)
              </span>
            </div>
          </div>

          {/* DDP Europe Price */}
          <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/60">
            <div className="text-xs font-bold text-slate-800">DDP Europe Price</div>
            <div className="text-right">
              <span className="text-sm font-black text-slate-900">
                {formatRmb(product.ddpEuropeRmb)}
              </span>
              <span className="text-xs font-bold text-emerald-700 ml-1.5">
                ({formatEuro(product.ddpEuropeRmb)}/unit)
              </span>
            </div>
          </div>
        </div>

        {/* Buttons Action Bar */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => openProductModal(product)}
            className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>

          <button
            onClick={() => addItem(product, 100, product.colours[0], "ddp_europe")}
            className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Enquiry</span>
          </button>
        </div>

        {/* Direct WhatsApp ask button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full py-1.5 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
          <span>Ask on WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
