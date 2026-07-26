import React from "react";
import { Check, Info, Sparkles, ShieldCheck, Zap } from "lucide-react";

export const TierComparison: React.FC = () => {
  return (
    <section id="tiers" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
            Specification Guide
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            Wireless Earbud Quality Tiers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Compare component specifications, battery capacity, chipsets, and playback times across our three wholesale earbud tiers.
          </p>
        </div>

        {/* 3 Tier Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* PREMIUM TIER CARD */}
          <div className="bg-white rounded-2xl border-2 border-indigo-600 shadow-md p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
              Top Specification
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-6 h-6 text-indigo-600" />
                <h3 className="text-2xl font-black text-slate-900">Premium Tier</h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                Engineered for maximum acoustic performance, extended battery longevity, and complete feature sets.
              </p>

              <div className="space-y-3 text-xs text-slate-700 border-t border-slate-100 pt-4">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Earbud Battery:</span>
                  <span className="font-bold text-slate-900">35 mAh</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Charging Case Battery:</span>
                  <span className="font-bold text-slate-900">200 mAh (with protection board)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Mainboard Chipset:</span>
                  <span className="font-bold text-slate-900">Jerry 6983D</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Speaker Driver:</span>
                  <span className="font-bold text-slate-900">F12 composite-membrane tuned</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Working Playback Time:</span>
                  <span className="font-bold text-emerald-700">5–6 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Standby Time:</span>
                  <span className="font-bold text-slate-900">~200 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Transmission Range:</span>
                  <span className="font-bold text-slate-900">10–15 metres</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Packaging:</span>
                  <span className="font-bold text-slate-900">Boxed & shrink-wrapped</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Quality Inspection:</span>
                  <span className="font-bold text-slate-900">100% factory inspection</span>
                </div>
              </div>

              {/* Listed Standard Functions */}
              <div className="mt-6 bg-slate-50 rounded-xl p-3 border border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  Standard Included Functions
                </h4>
                <ul className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700">
                  <li>• Device locating</li>
                  <li>• Device renaming</li>
                  <li>• Pop-up pairing</li>
                  <li>• In-ear detection</li>
                  <li>• Wireless charging</li>
                  <li>• Magnetic attachment</li>
                  <li>• Slide volume</li>
                  <li>• Real-time battery</li>
                </ul>
              </div>

              {/* Optional High-End Options (Separately listed as per mandate) */}
              <div className="mt-4 bg-indigo-50/80 rounded-xl p-3 border border-indigo-200">
                <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  Additional Manufacturer Options
                </h4>
                <p className="text-[11px] text-indigo-900 leading-tight">
                  Optional configurations available upon buyer request: Active noise cancellation (ANC), Transparency mode, and Beeping finder.
                </p>
              </div>
            </div>
          </div>

          {/* STANDARD TIER CARD */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-slate-700" />
                <h3 className="text-2xl font-black text-slate-900">Standard Tier</h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                Optimal balance of price and performance for high-turnover electronics retail stores.
              </p>

              <div className="space-y-3 text-xs text-slate-700 border-t border-slate-100 pt-4">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Earbud Battery:</span>
                  <span className="font-bold text-slate-900">30 mAh</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Charging Case Battery:</span>
                  <span className="font-bold text-slate-900">200 mAh (with protection board)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Mainboard Chipset:</span>
                  <span className="font-bold text-slate-900">5756C low-power chipset</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Speaker Driver:</span>
                  <span className="font-bold text-slate-900">F12 copper-ring speaker</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Working Playback Time:</span>
                  <span className="font-bold text-blue-700">4–4.5 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Standby Time:</span>
                  <span className="font-bold text-slate-900">~200 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Transmission Range:</span>
                  <span className="font-bold text-slate-900">5–10 metres</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Packaging:</span>
                  <span className="font-bold text-slate-900">Boxed & shrink-wrapped</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Quality Inspection:</span>
                  <span className="font-bold text-slate-900">100% factory inspection</span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-slate-50 rounded-xl p-3 border border-slate-200">
              <span className="text-xs font-semibold text-slate-700">
                Recommended for standard retail stock and online store catalog expansion.
              </span>
            </div>
          </div>

          {/* VALUE TIER CARD */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-6 h-6 text-slate-600" />
                <h3 className="text-2xl font-black text-slate-900">Value Tier</h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                Entry-level wholesale line engineered for maximum cost efficiency and budget promotion markets.
              </p>

              <div className="space-y-3 text-xs text-slate-700 border-t border-slate-100 pt-4">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Earbud Battery:</span>
                  <span className="font-bold text-slate-900">25 mAh</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Charging Case Battery:</span>
                  <span className="font-bold text-slate-900">180 mAh (with protection board)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Mainboard Chipset:</span>
                  <span className="font-bold text-slate-900">5756T</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Speaker Driver:</span>
                  <span className="font-bold text-slate-900">F12 speaker</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Working Playback Time:</span>
                  <span className="font-bold text-slate-800">2.5–3 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Standby Time:</span>
                  <span className="font-bold text-slate-900">~100 hours</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Transmission Range:</span>
                  <span className="font-bold text-slate-900">5–10 metres</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Packaging:</span>
                  <span className="font-bold text-slate-900">Boxed & shrink-wrapped</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="font-semibold text-slate-500">Quality Inspection:</span>
                  <span className="font-bold text-slate-900">100% factory inspection</span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-slate-50 rounded-xl p-3 border border-slate-200">
              <span className="text-xs font-semibold text-slate-700">
                Ideal for high-volume discount resellers and promotional giveaway bundles.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
