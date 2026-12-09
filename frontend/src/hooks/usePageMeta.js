import { useEffect } from 'react';
import { PAGE_META, SITE_URL } from '../data/seo';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Keeps <title>, description, canonical and Open Graph tags in step with the route. */
const usePageMeta = (pathname) => {
  useEffect(() => {
    const meta = PAGE_META[pathname] ?? PAGE_META['/'];
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);
};

export default usePageMeta;
