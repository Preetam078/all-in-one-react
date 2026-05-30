import { useEffect, useState } from "react"
import { generateGridData } from "./utils";

export default function BoggleGame() {
    const [gridSize, setGridSize] = useState(8);
    const [grid, setGrid] = useState([]);
    const [targetWords, setTargetWords] = useState([]);
    const [foundWords, setFoundWords] = useState([]);
    const [selection, setSelection] = useState([]);
    const [message, setMessage] = useState("");

    const initGame = () => {
        const { grid, placedWords } = generateGridData(gridSize);
        setGrid(grid);
        setTargetWords(placedWords);
        setFoundWords([]);
        setSelection([]);
        setMessage("Find all hidden words!");
    }

    useEffect(() => {
        initGame();
    },[])

    const toggleCell = (r, c) => {
        const isSelected = selection.some(s => s.r === r && s.c === c);
        if (isSelected) {
            setSelection(selection.filter(s => !(s.r === r && s.c === c)));
        } else {
            setSelection([...selection, { r, c, char: grid[r][c] }]);
        }
    };
    const checkWord = () => {
        const currentWord = selection.map(s => s.char).join("");
        if (targetWords.includes(currentWord) && !foundWords.includes(currentWord)) {
            setFoundWords([...foundWords, currentWord]);
            setMessage(`Correct! Found: ${currentWord}`);
            setSelection([]);
        } else {
            setMessage("Invalid word or already found.");
        }
    }



    return (
        <div style={{
            padding: '20px', maxWidth: '600px', margin: 'auto'
        }}>
            <h2>Boggle Word Search</h2>
            <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <input 
                    type="number" 
                    value={gridSize} 
                    onChange={(e) => setGridSize(parseInt(e.target.value))}
                    style={{ width: '50px' }}
                />

                <button onClick={initGame}>Generate Grid</button>
                <button onClick={() => setSelection([])}>Reset Selection</button>
                <button onClick={() => setFoundWords([])} style={{ color: 'red' }}>Reset Game</button>
            </div>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: `repeat(${gridSize}, 40px)`, 
                gap: '5px',
                marginBottom: '20px',
            }}>
                {
                    grid.map((row, r) => row.map((char, c) => {
                        const isSelected = selection.some(s => s.r === r && s.c === c);
                        return (
                            <div
                              key={`${r}-${c}`}
                              onClick={() => toggleCell(r, c)}
                              style={{
                                width: '40px', height: '40px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '1px solid #ccc',
                                cursor: 'pointer',
                                backgroundColor: isSelected ? '#ffd700' : 'white',
                                fontWeight: 'bold'
                              }}
                            >
                                {char}
                            </div>
                        )
                    }))
                }
            </div>

            <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '4px' }}>
                <p><strong>Selection:</strong> {selection.map(s => s.char).join("")}</p>
                <button onClick={checkWord} style={{ padding: '10px 20px', backgroundColor: '#000', color: '#fff', border: 'none' }}>
                    Check Word
                </button>
                <p>{message}</p>
                <hr />
                <p><strong>Words to Find ({targetWords.length}):</strong></p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {targetWords.map(w => (
                        <span key={w} style={{ textDecoration: foundWords.includes(w) ? 'line-through' : 'none', color: foundWords.includes(w) ? 'green' : 'black' }}>
                            {w}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}