import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "1. What is the minimum order quantity?",
      a: "The minimum order quantity (MOQ) is 100 units per product model. This allows us to offer optimized wholesale prices for European store owners and resellers.",
    },
    {
      q: "2. What is the China Price?",
      a: "The China Price means the unit price for an order handled or delivered inside China. Final domestic transport arrangements must be confirmed based on your designated warehouse or freight forwarder.",
    },
    {
      q: "3. What is the DDP Europe Price?",
      a: "The DDP Europe Price means an indicative delivered-duty-paid unit price for Europe. The final quotation must be confirmed using the destination country, order quantity, product mix, and package configuration.",
    },
    {
      q: "4. How are EUR prices calculated?",
      a: "EUR prices are calculated automatically from the RMB catalogue prices and rounded to two decimal places.",
    },
    {
      q: "5. Can I combine different product models?",
      a: "Yes, you can combine various wireless earbud models, charger adapters, and charger-and-cable sets to build a multi-model order list. Total order quantities and model splits can be confirmed via WhatsApp.",
    },
    {
      q: "6. Can I choose different colours?",
      a: "For products available in multiple colours (such as Black and White models), you can request your preferred colour ratio. Color split availability must be confirmed through WhatsApp before final ordering.",
    },
    {
      q: "7. Can I request custom packaging?",
      a: "Custom retail packaging, custom branding, and special boxing requests can be submitted during enquiry. All custom packaging arrangements and minimum batch requirements must be confirmed through WhatsApp.",
    },
    {
      q: "8. Can I order samples?",
      a: "Sample evaluations can be arranged for prospective wholesale buyers. Sample availability, shipping options, and arrangements must be confirmed directly through WhatsApp.",
    },
    {
      q: "9. Are the displayed prices final?",
      a: "Displayed catalogue prices are reference wholesale unit rates. Final quotations are subject to confirmation based on destination country, exact order quantities, package configuration, and current stock availability.",
    },
    {
      q: "10. How do I request a quotation?",
      a: "Simply browse the catalogue, add your required products and quantities to your Enquiry List, fill in your business details, and click 'Send Enquiry on WhatsApp' to send your itemized enquiry directly.",
    },
  ];

  return (
    <section id="faq" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
            Help Center
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Clear answers regarding wholesale MOQs, pricing structures, shipping modes, and quotation procedures.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-indigo-600" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
