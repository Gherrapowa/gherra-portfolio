import { useCallback, useEffect, useState } from 'react';

function parseRoute(pathname) {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const match = cleanPath.match(/^\/progetti\/([^/]+)$/);
  if (match) {
    return {
      page: 'project',
      projectId: match[1] === 'luma' ? 'gherraflix-video-plus' : decodeURIComponent(match[1]),
      pathname: cleanPath,
    };
  }
  return {
    page: 'home',
    projectId: null,
    pathname: '/',
  };
}

export function useRoute() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined') return;

    const { hash = '', replace = false } = options;
    const targetPath = to.replace(/\/+$/, '') || '/';
    const targetUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (replace) {
      window.history.replaceState({}, '', targetUrl);
    } else if (window.location.pathname !== targetPath || hash) {
      window.history.pushState({}, '', targetUrl);
    }

    setPathname(targetPath);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  return {
    route: parseRoute(pathname),
    navigate,
  };
}
