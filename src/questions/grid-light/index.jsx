import { useState } from "react";

export default function GridLight() {

    const config = [[1, 1, 1], [1, 0, 1], [1, 1, 1]];
    const totalGridCount = config.flat(Infinity).filter((currEle) => currEle === 1).length;

    const [selectedGrid, setSelectedGrid] = useState([]);
    const [disableAction, setDisableAction] = useState(false);

    const disableSelectionGrid = () => {
        setDisableAction(true);
        const timer = setInterval (() => {
            setSelectedGrid((prevSelection) => {
                const newSelection = [...prevSelection];
                if(newSelection.length === 0) {
                    clearInterval(timer);
                    setDisableAction(false);
                    return [];
                }
                newSelection.pop(); 
                return newSelection;
            })
        }, 1000)
    }

    const handleCellClick = (index) => {
        if(!selectedGrid.includes(index) && !disableAction) {
            const newSelection = [...selectedGrid, index];
            setSelectedGrid(newSelection)

            if(newSelection.length === totalGridCount) {
                disableSelectionGrid();
            }
        }
    }

    return (
        <div style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh"
        }}
        >
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 60px)",
                gap: "10px"
            }}>
                {
                    config.flat(Infinity).map((currCell, index) =>
                        currCell === 1 ? 
                        <Cell
                            key={index} onClick={() => handleCellClick(index)}
                            isSelected={selectedGrid.includes(index)}
                            isDisabled={disableAction}
                        /> : 
                        <span></span>
                    )
                }
            </div>
        </div>
    )
}

function Cell({
    onClick = () => { },
    isSelected = false,
    isDisabled = false
}) {
    return (
        <button style={{
            width: "60px",
            height: "60px",
            backgroundColor: isSelected ? "green" : "white",
            border: "1px solid black"
        }}
            onClick={onClick}
            disabled={isSelected || isDisabled}
        >

        </button>
    )
}