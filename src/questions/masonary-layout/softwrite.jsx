import React, { useState, useEffect, useRef, useMemo } from 'react';

const COLUMN_COUNT = 3;
const POOL_SIZE = 30; // Increased slightly to accommodate fast scrolls during loads
const GAP = 16;
const BUFFER = 600; // Larger buffer keeps scroll smooth during API fetches

const StableMasonry = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  
  const sentinelRef = useRef(null);

  // 1. Fetch Paginated Data
  useEffect(() => {
    const fetchMore = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=20`);
        const data = await res.json();
        
        const newItems = data.map(img => ({
          ...img,
          displayHeight: Math.floor(Math.random() * 200) + 200
        }));

        setItems(prev => [...prev, ...newItems]);
      } catch (err) {
        console.error("Failed to fetch page:", page, err);
      } finally {
        setLoading(false);
      }
    };

    fetchMore();
  }, [page]);

  // 2. Track Scroll Position for Virtualization
  useEffect(() => {
    const onScroll = () => setScrollTop(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 3. Intersection Observer for the Bottom Sentinel
  useEffect(() => {
    if (!sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Only trigger if we aren't already loading a page
        if (entries[0].isIntersecting && !loading) {
          setPage(prevPage => prevPage + 1);
        }
      },
      { rootMargin: '200px' } // Pre-trigger fetching 200px before reaching the end
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loading]); // Re-bind observer based on loading state to prevent double fetches

  // 4. Persistent Coordinate Map
  const { positionedItems, totalHeight } = useMemo(() => {
    const colHeights = new Array(COLUMN_COUNT).fill(0);
    const posItems = items.map((item, idx) => {
      const minH = Math.min(...colHeights);
      const colIdx = colHeights.indexOf(minH);
      const x = colIdx * (100 / COLUMN_COUNT);
      const y = minH;
      colHeights[colIdx] += item.displayHeight + GAP;
      return { ...item, x, y, globalIndex: idx };
    });
    return { positionedItems: posItems, totalHeight: Math.max(...colHeights) };
  }, [items]);

  // 5. The Stable Pool Logic
  const renderPool = () => {
    const visibleWindowStart = scrollTop - BUFFER;
    const visibleWindowEnd = scrollTop + window.innerHeight + BUFFER;

    // Filter items currently within the active view bounds
    const activeItems = positionedItems.filter(item => 
      item.y + item.displayHeight > visibleWindowStart && item.y < visibleWindowEnd
    );

    // Create stable slot slots
    const slots = new Array(POOL_SIZE).fill(null);

    // Module arithmetic to reuse DOM nodes reliably
    activeItems.forEach(item => {
      const slotIndex = item.globalIndex % POOL_SIZE;
      slots[slotIndex] = item;
    });

    return slots.map((item, slotIdx) => {
      if (!item) return null;

      return (
        <div
          key={slotIdx} // Reuses same 30 DOM nodes
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `calc(${100 / COLUMN_COUNT}% - ${GAP}px)`,
            height: item.displayHeight,
            transform: `translate3d(${item.x}vw, ${item.y}px, 0)`,
            willChange: 'transform',
            backgroundColor: '#eee',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            overflow: 'hidden'
          }}
        >
          <img 
            src={`https://picsum.photos/id/${item.id}/400/${item.displayHeight}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            alt=""
            loading="lazy"
          />
        </div>
      );
    });
  };

  return (
    <div style={{ height: totalHeight, position: 'relative', width: '100%' }}>
      {renderPool()}

      {/* Dynamic Bottom Sentinel positioned at totalHeight */}
      <div 
        ref={sentinelRef} 
        style={{ 
          position: 'absolute', 
          top: totalHeight > 0 ? totalHeight - 100 : 0, 
          width: '100%', 
          height: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }} 
      >
        {loading && <p style={{ color: '#888', fontSize: '14px' }}>Loading next pins...</p>}
      </div>
    </div>
  );
};

export default StableMasonry;