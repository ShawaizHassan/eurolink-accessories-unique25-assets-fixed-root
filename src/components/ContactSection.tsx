import React, { useState } from "react";
import { siteConfig } from "../config/siteConfig";
import { MessageCircle, Send, Globe, ShieldAlert } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    country: "",
    email: "",
    models: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let text = `Hello, I would like to discuss wholesale requirements.\n\n`;
    text += `Buyer Name: ${form.name || "N/A"}\n`;
    text += `Company: ${form.company || "N/A"}\n`;
    text += `Destination Country: ${form.country || "N/A"}\n`;
    text += `Email: ${form.email || "N/A"}\n`;
    if (form.models) text += `Required Models & Quantities:\n${form.models}\n\n`;
    if (form.message) text += `Additional Details:\n${form.message}\n\n`;
    text += `Please send me a final quotation.`;

    const url = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Column: Direct WhatsApp Info */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                Direct Contact
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Discuss Your Wholesale Requirements
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Send your required models, quantities and destination country, and request a final quotation through WhatsApp.
              </p>

              <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-600 rounded-xl">
                    <MessageCircle className="w-6 h-6 fill-white text-emerald-600" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">
                      Official Direct WhatsApp
                    </span>
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl font-black text-white hover:text-emerald-400 transition-colors font-mono"
                    >
                      {siteConfig.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <p className="text-xs text-slate-400 border-t border-slate-700/60 pt-3">
                  Service description: Wholesale enquiries for Europe and international markets. Minimum order quantity: 100 units per model.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Serving independent mobile accessory retailers and electronics stores across Europe.</span>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-slate-900 shadow-xl border border-slate-200">
              <h3 className="text-lg font-black text-slate-900 mb-4">
                Send Direct WhatsApp Enquiry
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Company Name"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Destination Country *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Germany, France..."
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Required Product Models & Quantities
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 100x Premium Gen 3, 200x 35W EU Orange Set"
                    value={form.models}
                    onChange={(e) => setForm({ ...form, models: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Additional Message / Packaging Requirements
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specify custom packaging or special delivery requirements..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 rounded-xl text-xs font-medium outline-hidden"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
