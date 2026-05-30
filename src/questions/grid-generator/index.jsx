import { useState } from "react"

export default function GridGenerator() {

    const [row, setRow] = useState(2)
    const [column, setColumn] = useState(10);

    return (
        <div style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: `repeat(${column}, 1fr)`,
            gridTemplateRows: `repeat(${row}, 1fr)`
        }}>
            {
                Array.from({ length: row * column }).map((_, index) => (
                    <div key={index} style={{
                        width: "50px",
                        height: "50px",
                        border: "1px solid black",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}>{index + 1}</div>
                ))
            }
        </div>
    )
}