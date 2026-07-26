import React, { useEffect, useState } from "react";
import { Product, DeliveryPreference } from "../types";
import { useEnquiry } from "../context/EnquiryContext";
import { formatEuro, formatRmb, generateSingleProductWhatsAppLink } from "../utils/formatters";
import { siteConfig } from "../config/siteConfig";
import {
  X,
  MessageCircle,
  Plus,
  Maximize2,
  PackageCheck,
  ShieldAlert,
  Check,
} from "lucide-react";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addItem, openImageModal } = useEnquiry();

  const [quantity, setQuantity] = useState(100);
  const [selectedColour, setSelectedColour] = useState(product.colours[0] || "White");
  const [preference, setPreference] = useState<DeliveryPreference>("ddp_europe");
  const [addedNotice, setAddedNotice] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Reset a stale image failure when switching products or when an imported
  // asset URL changes during AI Studio/Vite Fast Refresh.
  useEffect(() => {
    setImgError(false);
  }, [product.id, product.image]);

  const handleQuantityChange = (val: number) => {
    setQuantity(Math.max(100, val));
  };

  const handleAdd = () => {
    addItem(product, quantity, selectedColour, preference);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  const whatsappUrl = generateSingleProductWhatsAppLink(
    product.name,
    product.tier,
    product.chinaRmb,
    product.ddpEuropeRmb
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left Column: Image Area */}
          <div className="bg-slate-50 p-6 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-slate-200">
            <div className="relative aspect-square w-full max-w-xs flex items-center justify-center">
              {!imgError ? (
                <img
                  key={product.image}
                  src={product.image}
                  alt={product.name}
                  onLoad={() => setImgError(false)}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain cursor-pointer"
                  onClick={() => openImageModal(product.image, product.name)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 rounded-2xl p-4 text-center">
                  <PackageCheck className="w-12 h-12 text-slate-400 mb-2" />
                  <span className="text-xs font-semibold text-slate-500">
                    Product image being updated
                  </span>
                </div>
              )}

              <button
                onClick={() => openImageModal(product.image, product.name)}
                className="absolute bottom-2 right-2 p-2 bg-white/90 hover:bg-white text-slate-800 rounded-lg shadow-sm text-xs font-bold flex items-center gap-1.5"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Enlarge</span>
              </button>
            </div>

            <p className="mt-4 text-[11px] text-slate-400 text-center">
              Click image to view high-resolution asset
            </p>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Badges */}
              <div className="flex items-center gap-2 mb-2">
                {product.tier && (
                  <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-md bg-indigo-900 text-indigo-100">
                    {product.tier} Tier
                  </span>
                )}
                <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                  {product.category}
                </span>
              </div>

              {/* Product Title */}
              <h2 className="text-2xl font-black text-slate-900">{product.name}</h2>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Pricing Cards */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">
                    China Price
                  </span>
                  <span className="text-lg font-black text-slate-900 block mt-0.5">
                    {formatRmb(product.chinaRmb)}
                  </span>
                  <span className="text-xs font-bold text-indigo-700">
                    {formatEuro(product.chinaRmb)} / unit
                  </span>
                </div>

                <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-200">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase block">
                    DDP Europe Price
                  </span>
                  <span className="text-lg font-black text-slate-900 block mt-0.5">
                    {formatRmb(product.ddpEuropeRmb)}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
                    {formatEuro(product.ddpEuropeRmb)} / unit
                  </span>
                </div>
              </div>

              {/* Config Selectors */}
              <div className="mt-5 space-y-4 pt-4 border-t border-slate-100">
                {/* Colour selection */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Select Preferred Colour:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colours.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColour(c)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                          selectedColour === c
                            ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery preference */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Select Quotation Mode:
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <button
                      onClick={() => setPreference("ddp_europe")}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        preference === "ddp_europe"
                          ? "bg-indigo-50 text-indigo-900 border-indigo-600 font-bold"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      DDP Europe Delivered
                    </button>
                    <button
                      onClick={() => setPreference("china")}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        preference === "china"
                          ? "bg-indigo-50 text-indigo-900 border-indigo-600 font-bold"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      China Price (FOB)
                    </button>
                  </div>
                </div>

                {/* Quantity Input */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      Wholesale Quantity (Units):
                    </label>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      MOQ: 100 units
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={100}
                      step={50}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 100)}
                      className="w-32 py-2 px-3 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl font-bold text-slate-900 text-sm outline-hidden"
                    />
                    <div className="flex gap-1.5">
                      {[100, 200, 500, 1000].map((q) => (
                        <button
                          key={q}
                          onClick={() => setQuantity(q)}
                          className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border ${
                            quantity === q
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                  {quantity < 100 && (
                    <p className="mt-1 text-xs font-bold text-rose-600">
                      Minimum wholesale quantity: 100 units
                    </p>
                  )}
                </div>
              </div>

              {/* Detailed Specs Accordion / List */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider mb-2">
                  Technical Specifications
                </h4>
                <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1 border-b border-slate-200/60 last:border-0">
                      <span className="font-medium text-slate-500">{key}:</span>
                      <span className="font-semibold text-slate-800 text-right max-w-[60%]">{val}</span>
                    </div>
                  ))}
                  {product.packaging && (
                    <div className="flex justify-between py-1 border-b border-slate-200/60">
                      <span className="font-medium text-slate-500">Packaging:</span>
                      <span className="font-semibold text-slate-800">{product.packaging}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes if applicable */}
              {product.notes && product.notes.length > 0 && (
                <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    {product.notes.map((n, i) => (
                      <p key={i}>{n}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom CTA */}
            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
              {addedNotice && (
                <div className="p-2.5 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-xl flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-emerald-700" />
                  <span>Added {quantity} units to your Enquiry List!</span>
                </div>
              )}

              <button
                onClick={handleAdd}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add {quantity} units to Enquiry List</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Direct WhatsApp Enquiry ({siteConfig.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
