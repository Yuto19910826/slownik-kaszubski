/**
 * Diacritic-insensitive normalization for search matching.
 *
 * Folds both Polish and Kashubian diacritics down to their base ASCII letters so
 * that typing "jablko" matches "jabłkò", and typing "o" matches "ò"/"ô"/"ó".
 * The original, correctly-accented text is always kept for display — this is used
 * only when comparing query ⇄ entry.
 *
 * Strategy: lowercase, replace the few standalone letters that don't decompose
 * (ł, and its uppercase), then NFD-decompose and strip combining marks. This
 * covers ą ã ó ò ô ù ë é ń ś ź ż ć and anything else built from a base letter
 * plus a combining diacritic, without needing an exhaustive lookup table.
 */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

/**
 * Build a URL-safe slug from a headword (used when generating ids for new data).
 * Existing entries carry an explicit `id`, so this is a convenience helper.
 */
export function slugify(input: string): string {
  return normalize(input)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
