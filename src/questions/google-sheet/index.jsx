import { useEffect, useState, useRef } from "react";

const ROW_COUNT = 1000; // 1,000 virtual rows
const COLUMNS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)); // A to Z
const ROW_HEIGHT = 30;
const HEADER_HEIGHT = 40;
const ROW_INDEX_WIDTH = 50;
const CELL_WIDTH = 80;
const POOL_SIZE = 35;
const BUFFER = 10;

export default function VirtualizedGoogleSheet() {
    const [scrollTop, setScrollTop] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0); // Track horizontal scroll
    const [sheetData, setSheetData] = useState({});
    const [activeCell, setActiveCell] = useState(null);

    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = (e) => {
            setScrollTop(e.target.scrollTop);
            setScrollLeft(e.target.scrollLeft); // Capture horizontal scroll
        };
        const container = containerRef.current;
        if (container) {
            container.addEventListener('scroll', handleScroll);
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll);
            }
        };
    }, []);

    const handleCellChange = (rowIdx, colLetter, value) => {
        setSheetData(prev => ({
            ...prev,
            [`${rowIdx}_${colLetter}`]: value
        }));
    };

    const startRow = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
    const endRow = Math.min(ROW_COUNT - 1, Math.floor((scrollTop + 550) / ROW_HEIGHT) + BUFFER);

    const totalSheetHeight = ROW_COUNT * ROW_HEIGHT + HEADER_HEIGHT;
    const totalSheetWidth = COLUMNS.length * CELL_WIDTH + ROW_INDEX_WIDTH;

    // Fixed: Named correctly, cleaned up the array name typo, and isolated it to its own rendering scope
    const renderRows = () => {
        const activeRows = [];
        for (let r = startRow; r <= endRow; r++) {
            activeRows.push(r);
        }

        const rowSlots = new Array(POOL_SIZE).fill(null); // Fixed typo from 'rowSlot'
        activeRows.forEach(rowIdx => {
            const slotIndex = rowIdx % POOL_SIZE;
            rowSlots[slotIndex] = rowIdx;
        });

        return rowSlots.map((rowIdx, slotIdx) => {
            if (rowIdx === null) return null;

            const translateY = rowIdx * ROW_HEIGHT + HEADER_HEIGHT;

            return (
                <div
                    key={slotIdx} // STABLE DOM ROW
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: ROW_HEIGHT,
                        transform: `translate3d(0, ${translateY}px, 0)`,
                        willChange: 'transform',
                        display: 'flex',
                        borderBottom: '1px solid #e0e0e0',
                        boxSizing: 'border-box',
                        backgroundColor: '#fff',
                    }}
                >
                    {/* Fixed Row Number Column (Moves horizontally with scroll) */}
                    <div style={{
                        position: 'sticky',
                        left: 0,
                        transform: `translate3d(${scrollLeft}px, 0, 0)`,
                        willChange: 'transform',
                        zIndex: 3,
                        width: `${ROW_INDEX_WIDTH}px`,
                        minWidth: `${ROW_INDEX_WIDTH}px`,
                        height: '100%',
                        backgroundColor: '#f1f3f4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: '#666',
                        borderRight: '1px solid #c0c0c0',
                        fontWeight: 'bold',
                        userSelect: 'none',
                        boxSizing: 'border-box'
                    }}>
                        {rowIdx + 1}
                    </div>

                    {COLUMNS.map((col) => {
                        const cellKey = `${rowIdx}_${col}`;
                        const cellValue = sheetData[cellKey] || '';
                        const isActive = activeCell?.row === rowIdx && activeCell?.col === col;

                        return (
                            <div
                                key={col}
                                onClick={() => setActiveCell({ row: rowIdx, col })}
                                style={{
                                    width: `${CELL_WIDTH}px`,
                                    minWidth: `${CELL_WIDTH}px`,
                                    height: '100%',
                                    borderRight: '1px solid #e0e0e0',
                                    boxSizing: 'border-box',
                                    outline: isActive ? '2px solid #1a73e8' : 'none',
                                    zIndex: isActive ? 2 : 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    backgroundColor: isActive ? '#fff' : 'transparent',
                                }}
                            >
                                {isActive ? (
                                    <input
                                        type="text"
                                        value={cellValue}
                                        autoFocus
                                        onChange={(e) => handleCellChange(rowIdx, col, e.target.value)}
                                        onBlur={() => setActiveCell(null)}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            border: 'none',
                                            outline: 'none',
                                            padding: '0 6px',
                                            fontSize: '13px',
                                            fontFamily: 'sans-serif'
                                        }}
                                    />
                                ) : (
                                    <span style={{
                                        padding: '0 6px',
                                        fontSize: '13px',
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        width: '100%',
                                        cursor: 'cell',
                                        userSelect: 'none'
                                    }}>
                                        {cellValue}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            );
        });
    };

    // Correctly returned the main component UI scope
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f9fbfd', minHeight: '100vh' }}>
            <h3 style={{ margin: '0 0 15px 0', color: '#3c4043' }}>Virtualized Google Sheet (A-Z × 1,000 Rows)</h3>

            {/* Scroll Viewport Container */}
            <div
                ref={containerRef}
                style={{
                    width: '100%',
                    height: '550px',
                    overflow: 'auto',
                    border: '1px solid #c0c0c0',
                    position: 'relative',
                    backgroundColor: '#fff',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
                }}
            >
                {/* Virtual Canvas (forces scrollbars to match total bounds) */}
                <div style={{ height: totalSheetHeight, width: `${totalSheetWidth}px`, position: 'relative' }}>

                    {/* Fixed Top-Left Corner Box */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        transform: `translate3d(${scrollLeft}px, ${scrollTop}px, 0)`,
                        willChange: 'transform',
                        zIndex: 15,
                        width: `${ROW_INDEX_WIDTH}px`,
                        height: `${HEADER_HEIGHT}px`,
                        backgroundColor: '#e8eaed',
                        borderRight: '1px solid #c0c0c0',
                        borderBottom: '2px solid #c0c0c0',
                        boxSizing: 'border-box'
                    }} />

                    {/* Persistent Header Column Row (Pinned to top via transform) */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: HEADER_HEIGHT,
                        transform: `translate3d(0, ${scrollTop}px, 0)`, // Locks header in place vertically
                        willChange: 'transform',
                        zIndex: 10,
                        display: 'flex',
                        backgroundColor: '#f1f3f4',
                        borderBottom: '2px solid #c0c0c0',
                        boxSizing: 'border-box',
                    }}>
                        {/* Offset spacer to align header columns over active cells */}
                        <div style={{ width: `${ROW_INDEX_WIDTH}px`, minWidth: `${ROW_INDEX_WIDTH}px` }} />

                        {/* A to Z Labels */}
                        {COLUMNS.map((col) => (
                            <div
                                key={col}
                                style={{
                                    width: `${CELL_WIDTH}px`,
                                    minWidth: `${CELL_WIDTH}px`,
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold',
                                    fontSize: '12px',
                                    color: '#5f6368',
                                    borderRight: '1px solid #c0c0c0',
                                    boxSizing: 'border-box',
                                    userSelect: 'none'
                                }}
                            >
                                {col}
                            </div>
                        ))}
                    </div>

                    {/* Virtualized Rows */}
                    {renderRows()}
                </div>
            </div>
        </div>
    );
}