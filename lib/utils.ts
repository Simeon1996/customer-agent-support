import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names, de-duplicating conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

let counter = 0;
/** Stable-enough unique id for client-side records. */
export function uid(prefix = "id"): string {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}_${counter.toString(36)}`;
}

/** Format a number of cents as a USD string, e.g. 1800 -> "$18.00". */
export function money(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
