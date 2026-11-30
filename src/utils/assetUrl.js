export function assetUrl(p) {
  if (!p) return p;
  const base = import.meta.env.BASE_URL || './';
  return `${base}${p.replace(/^\//, '')}`;
}
