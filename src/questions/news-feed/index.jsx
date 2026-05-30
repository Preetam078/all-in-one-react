import { useEffect, useMemo, useRef, useState } from "react";

const POOL_SIZE = 12; // Small pool since newsfeed items are large and fill the screen quickly
const BUFFER = 400;   // Buffer pixels above/below viewport
const ESTIMATED_HEIGHTS = {
    SMALL: 130, // Text-only estimated height
    LARGE: 390  // Image + Text estimated height
};

export default function NewsFeed() {
    const [feedItems, setFeedItems] = useState([]);
    const [scrollTop, setScrollTop] = useState(0);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const sentinelRef = useRef(null);
    //const heightsCache = useRef({});

    useEffect(() => {
        const fetchFeed = async () => {
            setLoading(true);
            try {
                const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=10`);
                const data = await res.json();

                const mixedItems = data.map((img, idx) => {
                    const type = idx % 3 === 0 ? 'SMALL' : 'LARGE'; // 1 out of 3 is text-only
                    return {
                        id: img.id,
                        type,
                        author: img.author,
                        text: type === 'SMALL'
                            ? "Breaking: This is a short text-based update in your feed. It only contains textual descriptions and metadata."
                            : "Feature Story: A beautiful photo capturing modern design and architecture in detail. Read more about the photographer's journey.",
                        imageUrl: type === 'LARGE' ? `https://picsum.photos/id/${img.id}/600/250` : null
                    };
                });

                setFeedItems(prev => [...prev, ...mixedItems]);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFeed();
    }, [page]);

    useEffect(() => {
        const handleScroll = () => setScrollTop(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!sentinelRef.current) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !loading) {
                    setPage(p => p + 1);
                }
            },
            { rootMargin: '300px' }
        );
        observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, [loading]);

    const { positionedItems, totalHeight } = useMemo(() => {
    let currentY = 0;
    const posItems = feedItems.map((item, idx) => {

      //const cachedHeight = heightsCache.current[item.id];
      const height = ESTIMATED_HEIGHTS[item.type];
      
      const y = currentY;
      currentY += height + 16; // 16px gap between feed cards

      return { ...item, y, height, globalIndex: idx };
    });

    return { positionedItems: posItems, totalHeight: currentY };
  }, [feedItems]);

  const renderFeedPool = () => {
    const visibleStart = scrollTop - BUFFER;
    const visibleEnd = scrollTop + window.innerHeight + BUFFER;

    // Filter items in viewport
    const activeItems = positionedItems.filter(
      item => item.y + item.height > visibleStart && item.y < visibleEnd
    );

    // Prepare fixed-size pool array
    const slots = new Array(POOL_SIZE).fill(null);

    // Map active items to stable indices via Modulo Arithmetic
    activeItems.forEach(item => {
      const slotIndex = item.globalIndex % POOL_SIZE;
      slots[slotIndex] = item;
    });

    return slots.map((item, slotIdx) => {
      if (!item) return null;

      return (
        <div
          key={slotIdx} // STABLE DOM NODE (Softwrite Recycling)
          style={{
            position: 'absolute',
            top: 0,
            left: '5%',
            width: '90%',
            maxWidth: '600px',
            transform: `translate3d(0, ${item.y}px, 0)`,
            willChange: 'transform',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
            padding: '16px',
            boxSizing: 'border-box',
            transition: 'transform 0.15s cubic-bezier(0.2, 0, 0.2, 1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0070f3' }} />
            <div>
              <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{item.author}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Type: {item.type} | Pool Slot: {slotIdx}</div>
            </div>
          </div>

          {/* Card Text Content */}
          <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.5', color: '#333' }}>
            {item.text}
          </p>

          {/* Conditional Image Content (Large Item) */}
          {item.type === 'LARGE' && item.imageUrl && (
            <div style={{ width: '100%', height: '220px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#eaeaea' }}>
              <img
                src={item.imageUrl}
                alt="News media"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}
        </div>
      );
    });
  };

return (
    <div style={{ 
      height: totalHeight, 
      position: 'relative', 
      width: '100%', 
      backgroundColor: '#f5f5f7',
      minHeight: '100vh',
      paddingTop: '20px'
    }}>
      {renderFeedPool()}

      {/* Pagination Sentinel */}
      <div
        ref={sentinelRef}
        style={{
          position: 'absolute',
          top: Math.max(0, totalHeight - 150),
          width: '100%',
          height: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {loading && <p style={{ color: '#0070f3', fontWeight: 'bold' }}>Fetching stories...</p>}
      </div>
    </div>
  );

}