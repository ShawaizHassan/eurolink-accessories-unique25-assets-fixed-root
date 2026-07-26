import React from "react";
import { siteConfig } from "../config/siteConfig";
import {
  PackageCheck,
  Layers,
  Sparkles,
  MessageCircle,
  FileCheck2,
  Plug2,
  Sliders,
} from "lucide-react";

export const WhyUs: React.FC = () => {
  const points = [
    {
      title: "Wholesale-focused product selection",
      description: "Curated catalog designed specifically for independent electronics shops, online resellers, and regional distributors.",
      icon: PackageCheck,
    },
    {
      title: "Multiple quality and price levels",
      description: "Distinct Premium, Standard, and Value tiers allowing retailers to target different price points in their local market.",
      icon: Layers,
    },
    {
      title: "Transparent China and Europe price comparison",
      description: "Clear breakdown of domestic China unit cost vs indicative DDP Europe delivered pricing in both RMB and EUR.",
      icon: Sparkles,
    },
    {
      title: "EU plug charger options",
      description: "European standard 2-pin wall adapters and fast-charging cable sets ready for immediate retail distribution.",
      icon: Plug2,
    },
    {
      title: "Flexible product selection",
      description: "Combine different wireless earbud models, charger heads, and charger-and-cable sets to meet store minimum order requirements.",
      icon: Sliders,
    },
    {
      title: "Custom packaging enquiries accepted",
      description: "Custom branding, retail box modifications, and color split options available upon order enquiry.",
      icon: FileCheck2,
    },
    {
      title: "Direct WhatsApp communication",
      description: "Instant direct communication with our wholesale team for fast price confirmations and stock availability.",
      icon: MessageCircle,
    },
  ];

  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
            Wholesale Service
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-slate-900">
            Why Partner With Us
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Transparent pricing, structured tier options, and responsive communication for European mobile accessory retailers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-xs transition-all"
              >
                <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl w-fit mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Contact Banner */}
        <div className="mt-12 bg-slate-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-black">Ready to discuss your wholesale order?</h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
              Connect directly with our sales team via WhatsApp to request final price quotations, sample orders, or custom packaging options.
            </p>
          </div>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2 shrink-0"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
