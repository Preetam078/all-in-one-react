import { useEffect, useMemo, useRef, useState } from "react";

const COLUMN_COUNT = 3;
const GAP = 16;
const BUFFER = 500;

export default function HardWriteLayout() {

    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [scrollTop, setScrollTop] = useState(0);
    const containerRef = useRef(null);
    const sentinelRef = useRef(null);

    const fetchImages = async () => {
        const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=20`);
        const data = await res.json();

        const itemsWithHeights = data.map((img) => ({
            ...img,
            height: (Math.random() * 200) + 200
        }))

        setItems(prev => [...prev, ...itemsWithHeights]);
    }

    useEffect(() => { fetchImages() }, [page]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setPage(prev => prev + 1);
            }
        }, {
            threshold: 0.5
        })

        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect(sentinelRef.current)
    }, [items])

    useEffect(() => {
        const handleScroll = () => setScrollTop(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    const { positionedItems, totalHeight } = useMemo(() => {
        const columnHeights = new Array(COLUMN_COUNT).fill(0);
        const posItems = items.map((item) => {
            const minHeight = Math.min(...columnHeights);
            const columnIndex = columnHeights.indexOf(minHeight);

            const x = columnIndex * (100 / COLUMN_COUNT);
            const y = minHeight;

            columnHeights[columnIndex] += item.height + GAP;

            return { ...item, x, y };
        })

        return { positionedItems: posItems, totalHeight: Math.max(...columnHeights) };
    }, [items])

    const visibleItems = positionedItems.filter((currItem) => {
        return currItem.y + currItem.height > scrollTop - BUFFER && currItem.y < scrollTop + window.innerHeight + BUFFER;
    })

    return (
        <div
            ref={containerRef}
            style={{
                height: totalHeight,
                position: 'relative', width: '100%'
            }}
        >{
                visibleItems.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            position: "absolute",
                            width: `calc(${100 / COLUMN_COUNT}% - ${GAP}px)`,
                            height: item.height,
                            transform: `translate3d(${item.x}vw, ${item.y}px, 0)`,
                            transition: 'opacity 0.3s ease-in',
                            background: '#eee',
                            borderRadius: '8px',
                            overflow: 'hidden'
                        }}
                    >
                        <img
                            src={`https://picsum.photos/id/${item.id}/400/${item.height}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            alt="picsum"
                        />
                    </div>
                ))
            }
            <div ref={sentinelRef} style={{ position: 'absolute', top: totalHeight - 100, width: '100%', height: '10px' }} >
            </div>
        </div>
    )

}