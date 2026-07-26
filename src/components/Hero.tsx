import React from "react";
import { siteConfig } from "../config/siteConfig";
import { useEnquiry } from "../context/EnquiryContext";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  MessageCircle,
  PackageCheck,
  Zap,
} from "lucide-react";

export const Hero: React.FC = () => {
  const { openDrawer } = useEnquiry();

  const highlights = [
    {
      title: "MOQ from 100 units",
      description: "Low minimum order quantities designed for flexible store restocking.",
      icon: PackageCheck,
    },
    {
      title: "China & DDP Europe pricing",
      description: "Transparent price comparison per unit in both RMB and EUR.",
      icon: Globe2,
    },
    {
      title: "EU plug charger options",
      description: "Ready-to-sell European 2-pin adapters and fast charge sets.",
      icon: Zap,
    },
    {
      title: "Custom packaging enquiries",
      description: "Custom branding and packaging options available upon request.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative bg-slate-900 text-white overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-800">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            Direct B2B Catalogue for European Buyers
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Wholesale Mobile Accessories for European Retailers
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
            Explore wireless earbuds, EU chargers and charging accessories with transparent China and DDP Europe pricing.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-950/50 transition-all group"
            >
              <span>Browse Products</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={openDrawer}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              <span>Request Wholesale Quote</span>
            </button>
          </div>

        </div>

        {/* 4 Highlights Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-800">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 backdrop-blur-xs border border-slate-700/80 rounded-xl p-5 hover:border-indigo-500/50 transition-all shadow-sm"
              >
                <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-lg w-fit mb-3 border border-indigo-500/30">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
