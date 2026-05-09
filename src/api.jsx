export function apiUrl(path = "/") {
  const base = import.meta.env.VITE_API_URL || "http://localhost:5050";
  const normalizedBase = base.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}
