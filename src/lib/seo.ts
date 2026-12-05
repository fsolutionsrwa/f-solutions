import { useEffect } from "react";

export function useSeo(title: string, description: string, noIndex = false) {
  const pathname = window.location.pathname;

  useEffect(() => {
    const fullTitle = `${title} | F-Solutions Ltd`;
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `https://fsolutions.rw${canonicalPath}`;
    const shouldNoIndex = noIndex || /^\/(admin|auth)(\/|$)/.test(pathname);

    document.title = fullTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", fullTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", fullTitle);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute("content", shouldNoIndex ? "noindex,nofollow" : "index,follow");

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, noIndex, pathname]);
}
