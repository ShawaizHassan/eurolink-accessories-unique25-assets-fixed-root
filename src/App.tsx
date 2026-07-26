import React from "react";
import { EnquiryProvider, useEnquiry } from "./context/EnquiryContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TierComparison } from "./components/TierComparison";
import { Catalogue } from "./components/Catalogue";
import { WhyUs } from "./components/WhyUs";
import { FAQ } from "./components/FAQ";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { EnquiryDrawer } from "./components/EnquiryDrawer";
import { ProductModal } from "./components/ProductModal";
import { ImageEnlargeModal } from "./components/ImageEnlargeModal";

const MainContent: React.FC = () => {
  const { activeProductModal, closeProductModal, enlargedImage, closeImageModal } =
    useEnquiry();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Header Navigation */}
      <Header />

      {/* Main Sections */}
      <main>
        <Hero />
        <TierComparison />
        <Catalogue />
        <WhyUs />
        <FAQ />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over Enquiry Drawer */}
      <EnquiryDrawer />

      {/* Product Specification Modal */}
      {activeProductModal && (
        <ProductModal
          product={activeProductModal}
          onClose={closeProductModal}
        />
      )}

      {/* Enlarged Image Viewer Modal */}
      {enlargedImage && (
        <ImageEnlargeModal
          src={enlargedImage.src}
          title={enlargedImage.title}
          onClose={closeImageModal}
        />
      )}
    </div>
  );
};

export function App() {
  return (
    <EnquiryProvider>
      <MainContent />
    </EnquiryProvider>
  );
}

export default App;
