import React, { createContext, useContext, useEffect, useState } from "react";
import { BuyerInfo, DeliveryPreference, EnquiryItem, Product } from "../types";

const ENQUIRY_STORAGE_KEY = "b2b_wholesale_enquiry_list_v1";
const BUYER_STORAGE_KEY = "b2b_wholesale_buyer_info_v1";

const defaultBuyerInfo: BuyerInfo = {
  name: "",
  company: "",
  country: "Germany",
  email: "",
  whatsapp: "",
  deliveryPreference: "ddp_europe",
  message: "",
};

interface EnquiryContextType {
  items: EnquiryItem[];
  buyerInfo: BuyerInfo;
  isDrawerOpen: boolean;
  activeProductModal: Product | null;
  enlargedImage: { src: string; title: string } | null;
  
  // Actions
  addItem: (
    product: Product,
    quantity?: number,
    colour?: string,
    preference?: DeliveryPreference
  ) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateColour: (productId: string, colour: string) => void;
  updatePreference: (productId: string, preference: DeliveryPreference) => void;
  removeItem: (productId: string) => void;
  clearEnquiry: () => void;
  setBuyerInfo: (info: Partial<BuyerInfo>) => void;
  
  // UI State Controls
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  openImageModal: (src: string, title: string) => void;
  closeImageModal: () => void;
  
  // Computed helpers
  totalQuantity: number;
  totalChinaRmb: number;
  totalDdpRmb: number;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<EnquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem(ENQUIRY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [buyerInfo, setBuyerInfoState] = useState<BuyerInfo>(() => {
    try {
      const saved = localStorage.getItem(BUYER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultBuyerInfo;
    } catch {
      return defaultBuyerInfo;
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(
    null
  );
  const [enlargedImage, setEnlargedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save enquiry list:", err);
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(BUYER_STORAGE_KEY, JSON.stringify(buyerInfo));
    } catch (err) {
      console.error("Failed to save buyer info:", err);
    }
  }, [buyerInfo]);

  const addItem = (
    product: Product,
    quantity = 100,
    colour?: string,
    preference: DeliveryPreference = "ddp_europe"
  ) => {
    const minQty = Math.max(quantity, 100);
    const initialColour = colour || product.colours[0] || "Default";

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.product.id === product.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + minQty,
          selectedColour: colour || updated[existingIndex].selectedColour,
          deliveryPreference: preference || updated[existingIndex].deliveryPreference,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity: minQty,
            selectedColour: initialColour,
            deliveryPreference: preference,
          },
        ];
      }
    });

    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(100, quantity) }
          : item
      )
    );
  };

  const updateColour = (productId: string, colour: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, selectedColour: colour }
          : item
      )
    );
  };

  const updatePreference = (
    productId: string,
    preference: DeliveryPreference
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, deliveryPreference: preference }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearEnquiry = () => {
    setItems([]);
  };

  const setBuyerInfo = (info: Partial<BuyerInfo>) => {
    setBuyerInfoState((prev) => ({ ...prev, ...info }));
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);

  const openProductModal = (product: Product) => setActiveProductModal(product);
  const closeProductModal = () => setActiveProductModal(null);

  const openImageModal = (src: string, title: string) =>
    setEnlargedImage({ src, title });
  const closeImageModal = () => setEnlargedImage(null);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalChinaRmb = items.reduce(
    (sum, item) => sum + item.product.chinaRmb * item.quantity,
    0
  );

  const totalDdpRmb = items.reduce(
    (sum, item) => sum + item.product.ddpEuropeRmb * item.quantity,
    0
  );

  return (
    <EnquiryContext.Provider
      value={{
        items,
        buyerInfo,
        isDrawerOpen,
        activeProductModal,
        enlargedImage,
        addItem,
        updateQuantity,
        updateColour,
        updatePreference,
        removeItem,
        clearEnquiry,
        setBuyerInfo,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        openProductModal,
        closeProductModal,
        openImageModal,
        closeImageModal,
        totalQuantity,
        totalChinaRmb,
        totalDdpRmb,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
};
