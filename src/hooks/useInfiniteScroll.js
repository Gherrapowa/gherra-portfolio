import { useCallback, useEffect, useRef, useState } from 'react';

export function useInfiniteScroll(items, { pageSize = 4, resetKey = '' } = {}) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    setVisibleCount(pageSize);
    setIsLoadingMore(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [resetKey, pageSize]);

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    []
  );

  const totalCount = items.length;
  const hasMore = visibleCount < totalCount;

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    timerRef.current = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + pageSize, totalCount));
      setIsLoadingMore(false);
      timerRef.current = null;
    }, 260);
  }, [hasMore, isLoadingMore, pageSize, totalCount]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMore();
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore, visibleCount]);

  return {
    visibleItems: items.slice(0, visibleCount),
    visibleCount: Math.min(visibleCount, totalCount),
    totalCount,
    hasMore,
    isLoadingMore,
    loadMore,
    sentinelRef,
  };
}
