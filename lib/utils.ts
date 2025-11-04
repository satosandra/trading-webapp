import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function decodeJWT(token: string | null | undefined) {
  if (!token || typeof token !== "string") {
    return null;
  }

  // Check if token has the correct JWT format (3 parts separated by dots)
  const parts = token.split(".");
  if (parts.length !== 3) {
    return null;
  }

  try {
    const payload = parts[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch (error) {
    return null;
  }
}

export function debounce<F extends (...args: any[]) => any>(
  fn: F,
  wait: number
) {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}

export function isTokenExpired(token: string | null | undefined) {
  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTime;
}

export const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export const currencyFormatter = (
  value: number | string,
  currency?: string,
  fraction = 2
): string => formatter(currency, fraction)(value);

type FormatterFn = (value: number | string) => string;

export const formatter = (
  currency?: string,
  fractionDigits = 2
): FormatterFn => {
  const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency ?? "NGN",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });

  const format: FormatterFn = (value) => {
    const raw = intl.format(Number(value));
    return raw.replace(/\s+/g, "");
  };

  return format;
};
