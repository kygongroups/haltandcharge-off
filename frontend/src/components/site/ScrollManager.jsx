import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getLenis, NAV_OFFSET } from "@/hooks/useLenis";
import { trackPageView } from "@/lib/analytics";

export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = getLenis();
    const toTop = () => {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    };
    if (hash) {
      // Wait a frame so the new page has rendered its target.
      const raf = requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (!el) return;
        // Reset first: Lenis still holds the previous page's scroll offset when measuring.
        toTop();
        const y = el.getBoundingClientRect().top + NAV_OFFSET;
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      });
      return () => cancelAnimationFrame(raf);
    }
    toTop();
  }, [pathname, hash]);

  useEffect(() => {
    // Defer so the page's Seo effect has set document.title first.
    const t = setTimeout(() => trackPageView(pathname), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
