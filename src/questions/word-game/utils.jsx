const DICTIONARY = ["REACT", "NODE", "VITE", "REDUX", "VEO", "GEMINI", "HTML", "CSS", "JAVASCRIPT"];

export const generateGridData = (gridSize) => {

    const grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(""));

    const wordCount = Math.floor(gridSize / 2);
    const selectedWord = [...DICTIONARY]
        .sort(() => 0.5 - Math.random())
        .slice(0, wordCount);

    const placedWords = [];

    const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];
    selectedWord.forEach((currWord) => {
        let placed = false;
        let attempt = 0;

        while (!placed && attempt < 100) {
            const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);

            function canPlace() {
                for (let i = 0; i < currWord.length; i++) {
                    const nRow = row + i * dr;
                    const nCol = col + i * dc;

                    if (nRow < 0 || nRow >= gridSize ||
                        nCol < 0 || nCol >= gridSize ||
                        (grid[nRow][nCol] !== "" && grid[nRow][nCol] !== currWord[i])
                    ) {
                        return false;
                    }
                }
                return true;
            }

            function place() {
                for (let i = 0; i < currWord.length; i++) {
                    const nRow = row + i * dr;
                    const nCol = col + i * dc;
                    grid[nRow][nCol] = currWord[i];
                }
            }

            if (canPlace()) {
                place();
                placedWords.push(currWord);
                placed = true;
            }
            attempt++;
        }
    })

    for(let i = 0; i < gridSize; i++) {
        for(let j = 0; j < gridSize; j++) {
            if(grid[i][j] === "") {
                grid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
            }
        }
    }

    return { grid, placedWords }
}