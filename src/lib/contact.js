const digits = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "");

// Empty until a real number is set, so students never land on a dead chat.
export const WHATSAPP_URL = digits.length >= 10 ? `https://wa.me/${digits}` : "";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@globalvisaconnect.com";
