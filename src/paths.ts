export const santriBookCover = assetUrl(
  "Santri Kok Gituh_ – Faiz Rochmatullah.png",
);

function normalizePath(path: string) {
  const normalized = path.replace(/\/+$/, "") || "/";
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}

export function assetUrl(path: string) {
  const assetPath = path
    .replace(/^\/+/, "")
    .split("/")
    .map(encodeURIComponent)
    .join("/");
  return `${import.meta.env.BASE_URL}${assetPath}`;
}

export function routeHref(path: string) {
  return `#${normalizePath(path)}`;
}

export function currentRoute() {
  const hash = window.location.hash;
  if (hash.startsWith("#/")) {
    return normalizePath(hash.slice(1).split("#")[0] ?? "/");
  }

  const pathname = normalizePath(window.location.pathname);
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
  if (basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))) {
    return normalizePath(pathname.slice(basePath.length));
  }

  return pathname;
}
