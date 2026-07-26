import React from "react";
import { siteConfig } from "../config/siteConfig";
import { MessageCircle, Printer, FileText } from "lucide-react";

export const Footer: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 print:bg-white print:text-slate-900 print:border-t-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800 print:hidden">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-xl font-black text-white uppercase tracking-tight">
              {siteConfig.brandName}
            </span>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="#catalogue" className="hover:text-white transition-colors">
                  Full Product Catalogue
                </a>
              </li>
              <li>
                <a href="#tiers" className="hover:text-white transition-colors">
                  Earbud Tier Comparison
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Work With Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Direct WhatsApp Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Box */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Wholesale Enquiries
            </h4>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 p-3 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 rounded-xl transition-all text-xs font-bold w-full"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-400 text-emerald-400 shrink-0" />
              <div className="truncate">
                <span className="block text-[10px] text-emerald-400 uppercase font-normal">
                  WhatsApp Contact
                </span>
                <span className="font-mono">{siteConfig.whatsappDisplay}</span>
              </div>
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-semibold w-full transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Print Only Header Info */}
        <div className="hidden print:block mb-6 text-xs text-slate-700">
          <p className="font-bold text-sm text-slate-900">{siteConfig.brandName}</p>
          <p>Official B2B Wholesale Catalogue | Direct WhatsApp: {siteConfig.whatsappDisplay}</p>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
          <p className="text-[11px] font-mono">
            Direct B2B Catalogue | Minimum Order Quantity: 100 units
          </p>
        </div>
      </div>
    </footer>
  );
};
