import { siteConfig } from "../config/siteConfig";
import { BuyerInfo, EnquiryItem } from "../types";

export function calculateEuro(rmbAmount: number): number {
  return Number((rmbAmount / siteConfig.rmbPerEuro).toFixed(2));
}

export function formatRmb(amount: number): string {
  return `¥${amount.toFixed(2)}`;
}

export function formatEuro(amountInRmb: number): string {
  const euro = calculateEuro(amountInRmb);
  return `€${euro.toFixed(2)}`;
}

export function generateWhatsAppLink(
  items: EnquiryItem[],
  buyerInfo: BuyerInfo
): string {
  if (items.length === 0) {
    const text = `Hello, I would like to request a wholesale quotation for mobile accessories.`;
    return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }

  let text = `Hello, I would like to request a wholesale quotation.\n\n`;

  text += `Buyer: ${buyerInfo.name || "N/A"}\n`;
  text += `Company: ${buyerInfo.company || "N/A"}\n`;
  text += `Destination country: ${buyerInfo.country || "N/A"}\n`;
  text += `Email: ${buyerInfo.email || "N/A"}\n`;
  text += `WhatsApp: ${buyerInfo.whatsapp || "N/A"}\n`;
  text += `Preferred quotation: ${
    buyerInfo.deliveryPreference === "china" ? "China Price" : "DDP Europe Price"
  }\n\n`;

  text += `Products:\n`;
  items.forEach((item, index) => {
    const p = item.product;
    const chinaEuro = formatEuro(p.chinaRmb);
    const ddpEuro = formatEuro(p.ddpEuropeRmb);

    text += `${index + 1}. ${p.name}\n`;
    if (p.tier) {
      text += `Tier: ${p.tier.toUpperCase()}\n`;
    }
    text += `Quantity: ${item.quantity} units\n`;
    text += `Colour: ${item.selectedColour}\n`;
    text += `China Price: ${formatRmb(p.chinaRmb)} / ${chinaEuro} per unit\n`;
    text += `DDP Europe: ${formatRmb(p.ddpEuropeRmb)} / ${ddpEuro} per unit\n\n`;
  });

  if (buyerInfo.message && buyerInfo.message.trim() !== "") {
    text += `Additional message:\n${buyerInfo.message.trim()}\n\n`;
  }

  text += `Please confirm final availability, product configuration, packaging, delivery arrangements and total quotation.`;

  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function generateSingleProductWhatsAppLink(
  productName: string,
  tier?: string,
  chinaRmb?: number,
  ddpRmb?: number
): string {
  let text = `Hello, I am interested in a wholesale quote for: ${productName}`;
  if (tier) text += ` (${tier.toUpperCase()} Tier)`;
  if (chinaRmb !== undefined && ddpRmb !== undefined) {
    text += `\nChina Price: ${formatRmb(chinaRmb)} (${formatEuro(chinaRmb)}) | DDP Europe: ${formatRmb(ddpRmb)} (${formatEuro(ddpRmb)})`;
  }
  text += `\nMinimum Order Quantity: 100 units. Please provide current stock availability and lead times.`;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
