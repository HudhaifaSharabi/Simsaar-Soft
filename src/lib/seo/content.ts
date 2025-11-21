export const excerpt = (text: string, length = 160): string => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= length) return clean;
  const sliced = clean.slice(0, length);
  return `${sliced.slice(0, sliced.lastIndexOf(" "))}…`;
};

export const slugify = (title: string): string =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

