import React from "react";
import { useEnquiry } from "../context/EnquiryContext";
import { formatEuro, formatRmb, generateWhatsAppLink } from "../utils/formatters";
import { siteConfig } from "../config/siteConfig";
import {
  X,
  Trash2,
  MessageCircle,
  ShieldAlert,
  ShoppingBag,
  Info,
  Check,
} from "lucide-react";

export const EnquiryDrawer: React.FC = () => {
  const {
    items,
    buyerInfo,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    updateColour,
    updatePreference,
    removeItem,
    clearEnquiry,
    setBuyerInfo,
    totalQuantity,
    totalChinaRmb,
    totalDdpRmb,
  } = useEnquiry();

  if (!isDrawerOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = generateWhatsAppLink(items, buyerInfo);
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col justify-between relative">
        {/* Drawer Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-lg font-black tracking-tight">Wholesale Enquiry List</h2>
              <p className="text-xs text-slate-400">
                {items.length} product model{items.length !== 1 ? "s" : ""} selected ({totalQuantity} total units)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearEnquiry}
                className="text-xs font-semibold text-slate-400 hover:text-rose-400 px-2 py-1 rounded transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={closeDrawer}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Drawer Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {items.length > 0 ? (
            <>
              {/* Product Items List */}
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">
                  Selected Products ({items.length})
                </h3>

                {items.map((item) => {
                  const p = item.product;
                  const unitPriceRmb =
                    item.deliveryPreference === "china"
                      ? p.chinaRmb
                      : p.ddpEuropeRmb;
                  const subtotalRmb = unitPriceRmb * item.quantity;

                  return (
                    <div
                      key={p.id}
                      className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row gap-4 justify-between"
                    >
                      {/* Left thumbnail & detail */}
                      <div className="flex gap-3 items-start flex-1">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-16 h-16 object-contain bg-white rounded-xl p-1 border border-slate-200 shrink-0"
                        />
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-900">{p.name}</h4>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            {p.tier && (
                              <span className="font-extrabold uppercase text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                                {p.tier}
                              </span>
                            )}
                            <span>Category: {p.category}</span>
                          </div>

                          {/* Colour selector */}
                          <div className="pt-1 flex items-center gap-2 text-xs">
                            <span className="font-semibold text-slate-500">Colour:</span>
                            <select
                              value={item.selectedColour}
                              onChange={(e) => updateColour(p.id, e.target.value)}
                              className="py-0.5 px-2 bg-white border border-slate-300 rounded-md text-xs font-medium"
                            >
                              {p.colours.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Right Quantity & Price Controls */}
                      <div className="flex flex-col sm:items-end justify-between space-y-2 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200">
                        {/* Remove item button */}
                        <button
                          onClick={() => removeItem(p.id)}
                          className="text-slate-400 hover:text-rose-600 transition-colors self-end"
                          title="Remove from enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Quantity Input */}
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-slate-500 font-semibold">Qty:</label>
                          <input
                            type="number"
                            min={100}
                            step={50}
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(p.id, parseInt(e.target.value) || 100)
                            }
                            className="w-20 py-1 px-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-center"
                          />
                        </div>

                        {item.quantity < 100 && (
                          <span className="text-[10px] font-bold text-rose-600">
                            Minimum wholesale quantity: 100 units
                          </span>
                        )}

                        {/* Subtotal */}
                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-900 block">
                            Subtotal: {formatRmb(subtotalRmb)}
                          </span>
                          <span className="text-[11px] font-bold text-indigo-700 block">
                            ({formatEuro(subtotalRmb)})
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Buyer Information Form */}
              <form onSubmit={handleSendWhatsApp} className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-indigo-600" />
                  Buyer & Quotation Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hans Mueller"
                      value={buyerInfo.name}
                      onChange={(e) => setBuyerInfo({ name: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. EuroMobile Retail GmbH"
                      value={buyerInfo.company}
                      onChange={(e) => setBuyerInfo({ company: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Destination Country *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Germany, Netherlands, France..."
                      value={buyerInfo.country}
                      onChange={(e) => setBuyerInfo({ country: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      WhatsApp Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +49 170 123456"
                      value={buyerInfo.whatsapp}
                      onChange={(e) => setBuyerInfo({ whatsapp: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. buyer@euromobile.eu"
                    value={buyerInfo.email}
                    onChange={(e) => setBuyerInfo({ email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Quotation Delivery Mode Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setBuyerInfo({ deliveryPreference: "ddp_europe" })}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        buyerInfo.deliveryPreference === "ddp_europe"
                          ? "bg-blue-50 text-blue-900 border-blue-600 font-bold"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      DDP Europe Price
                    </button>
                    <button
                      type="button"
                      onClick={() => setBuyerInfo({ deliveryPreference: "china" })}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        buyerInfo.deliveryPreference === "china"
                          ? "bg-blue-50 text-blue-900 border-blue-600 font-bold"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      China Price (FOB)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Additional Message / Packaging Requirements
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specify custom packaging, color splits, or express delivery requests..."
                    value={buyerInfo.message}
                    onChange={(e) => setBuyerInfo({ message: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-600 rounded-xl text-xs font-medium text-slate-800 outline-hidden"
                  ></textarea>
                </div>

                <button type="submit" className="hidden" id="hidden-whatsapp-submit" />
              </form>
            </>
          ) : (
            <div className="py-16 text-center">
              <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">Your Enquiry List is Empty</h3>
              <p className="mt-1 text-xs text-slate-500 max-w-xs mx-auto">
                Browse our product catalogue and click "+ Enquiry" on any item to build your wholesale quotation list.
              </p>
              <button
                onClick={closeDrawer}
                className="mt-6 px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Browse Product Catalogue
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 space-y-4">
            {/* Totals Summary */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>China Price Total:</span>
                <span className="font-bold text-slate-900">
                  {formatRmb(totalChinaRmb)} ({formatEuro(totalChinaRmb)})
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-800 pt-1.5 border-t border-slate-100 font-bold">
                <span>DDP Europe Total:</span>
                <span className="font-extrabold text-indigo-700 text-sm">
                  {formatRmb(totalDdpRmb)} ({formatEuro(totalDdpRmb)})
                </span>
              </div>

              {/* Exact Mandated Note */}
              <div className="pt-2 text-[11px] font-semibold text-slate-500 italic">
                Estimated catalogue total—subject to final quotation and confirmation.
              </div>
            </div>

            {/* Final Action Button */}
            <a
              href={generateWhatsAppLink(items, buyerInfo)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Send Enquiry on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
