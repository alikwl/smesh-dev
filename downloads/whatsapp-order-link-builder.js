/**
 * Smesh.dev — Pre-Filled WhatsApp Order Link Builder
 * Companion helper for: https://smesh.dev/blog/one-page-shop-whatsapp-ordering/
 *
 * Works in any browser, Astro, Next.js, or vanilla JS page. Zero dependencies.
 */

export function buildWhatsAppOrderUrl({
  phoneE164Digits, // Digits only, country code included. Example: "15551234567" (placeholder)
  productName,
  variant = "",
  quantity = 1,
  unitPriceLabel = "",
  city = "",
  note = "",
}) {
  const cleanPhone = String(phoneE164Digits).replace(/\D/g, "");
  if (!cleanPhone) {
    throw new Error("phoneE164Digits is required (digits only with country code).");
  }

  const lines = [
    "Hi! I would like to place an order:",
    `Product: ${productName}`,
    variant ? `Option: ${variant}` : null,
    `Quantity: ${quantity}`,
    unitPriceLabel ? `Listed price: ${unitPriceLabel}` : null,
    city ? `Delivery city: ${city}` : null,
    note ? `Note: ${note}` : null,
    "Please confirm total, delivery time, and payment details.",
  ].filter(Boolean);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// Example usage:
// const href = buildWhatsAppOrderUrl({
//   phoneE164Digits: "15551234567",
//   productName: "Cedar & Amber Jar Candle",
//   variant: "250g Glass Jar",
//   quantity: 2,
//   unitPriceLabel: "$24 each",
//   city: "Lahore",
// });
