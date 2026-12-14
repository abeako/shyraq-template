import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Ссылка на WhatsApp с готовым текстом сообщения. */
export function waLink(phone: string, text?: string) {
  return text
    ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${phone}`;
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
