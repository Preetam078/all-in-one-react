import { useState, useEffect, useRef } from "react";

const POOL_SIZE = 3; 
const SLIDE_WIDTH = 700;

export default function Carousel() {
    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            backgroundColor: "#f5f5f7"
        }}>
            <Container />
        </div>
    );
}

function Container() {
    const images = [
        "https://images.unsplash.com/flagged/1/apple-gear-looking-pretty.jpg?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/1/type-away-numero-dos.jpg?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "https://fastly.picsum.photos/id/3/5000/3333.jpg?hmac=GDjZ2uNWE3V59PkdDaOzTOuV3tPWWxJSf4fNcxu4S2g",
        "https://fastly.picsum.photos/id/10/2500/1667.jpg?hmac=J04WWC_ebchx3WwzbM-Z4_KC_LeLBWr5LZMaAkWkF68",
        "https://fastly.picsum.photos/id/17/2500/1667.jpg?hmac=HD-JrnNUZjFiP2UZQvWcKrgLoC_pc_ouUSWv8kHsJJY",
        "https://fastly.picsum.photos/id/22/4434/3729.jpg?hmac=fjZdkSMZJNFgsoDh8Qo5zdA_nSGUAWvKLyyqmEt2xs0"
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const totalSlides = images.length;

    // Use a ref to keep track of the transition lockout state safely across renders
    const transitionTimeout = useRef(null);

    const handlePrev = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const handleNext = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    };

    // Release the transition lockout once the CSS transition completes (500ms)
    useEffect(() => {
        if (isTransitioning) {
            transitionTimeout.current = setTimeout(() => {
                setIsTransitioning(false);
            }, 500); // Must match the CSS transition duration exactly
        }
        return () => clearTimeout(transitionTimeout.current);
    }, [activeIndex, isTransitioning]);

    const renderPool = () => {
        const visibleIndices = [
            (activeIndex - 1 + totalSlides) % totalSlides,
            activeIndex,
            (activeIndex + 1) % totalSlides
        ];

        const slots = new Array(POOL_SIZE).fill(null);
        visibleIndices.forEach((globalIndex) => {
            const slotIndex = globalIndex % POOL_SIZE;
            slots[slotIndex] = globalIndex;
        });

        return slots.map((globalIndex, slotIdx) => {
            if (globalIndex === null) return null;

            let offsetIndex = globalIndex - activeIndex;

            // Normalize the offset array wraps
            if (offsetIndex < -1) offsetIndex += totalSlides;
            if (offsetIndex > 1) offsetIndex -= totalSlides;

            const translateX = offsetIndex * SLIDE_WIDTH;
            
            // To prevent visual jumping, we completely disable the transition for the slot
            // that is transitioning *around* the loop behind the viewport scenes.
            // When we click 'Next', the slide at offset 1 is coming in, and the slide at offset 0 is leaving.
            // The slot at index -1 is wrapping around and should jump silently without animation.
            const isWrapping = (offsetIndex === -1 && !isTransitioning) || (offsetIndex === 1 && !isTransitioning);

            return (
                <div
                    key={slotIdx}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: `${SLIDE_WIDTH}px`,
                        height: '100%',
                        transform: `translate3d(${translateX}px, 0, 0)`,
                        // cubic-bezier(0.22, 1, 0.36, 1) provides a smoother deceleration curve (Apple style)
                        transition: isWrapping ? 'none' : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                        willChange: 'transform',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden' // Force hardware GPU acceleration on iOS/Safari
                    }}
                >
                    <img 
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            userSelect: "none"
                        }} 
                        src={images[globalIndex]} 
                        alt={`Slide ${globalIndex + 1}`}
                    />
                </div>
            );
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{
                width: `${SLIDE_WIDTH}px`,
                height: "500px",
                border: "1px solid #c0c0c0",
                borderRadius: "16px",
                overflow: "hidden", 
                position: "relative",
                backgroundColor: "#000",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
            }}>
                {renderPool()}
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <button 
                    onClick={handlePrev}
                    disabled={isTransitioning}
                    style={{
                        ...buttonStyle,
                        opacity: isTransitioning ? 0.6 : 1,
                        cursor: isTransitioning ? 'not-allowed' : 'pointer'
                    }}
                >
                    ← Prev
                </button>

                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#4a4a4a', userSelect: 'none' }}>
                    {activeIndex + 1} / {totalSlides}
                </span>

                <button 
                    onClick={handleNext}
                    disabled={isTransitioning}
                    style={{
                        ...buttonStyle,
                        opacity: isTransitioning ? 0.6 : 1,
                        cursor: isTransitioning ? 'not-allowed' : 'pointer'
                    }}
                >
                    Next →
                </button>
            </div>
        </div>
    );
}

const buttonStyle = {
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
    backgroundColor: '#fff',
    border: '1px solid #dcdcdc',
    borderRadius: '30px',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
    outline: 'none'
};