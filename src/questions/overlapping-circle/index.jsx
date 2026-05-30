import { useState } from "react"

const RADIUS = 50
export default function OverlappingCircle () {
    
    const [circles, setCircles] = useState([])

    const handleViewClick = (e) => {
        const { clientX, clientY } = e
        const newCircle = {
            top: clientY - RADIUS, 
            left: clientX - RADIUS,
            bottom: clientY + RADIUS,
            right: clientX + RADIUS,
            background: "green"
        };
      const updatedPrevCircles = circles.map((circle) => {
            // Collision Detection Logic (AABB overlap)
            const isOverlapping = 
                newCircle.left < circle.right &&
                newCircle.right > circle.left &&
                newCircle.top < circle.bottom &&
                newCircle.bottom > circle.top;

            if (isOverlapping) {
                newCircle.background = "red"; // Mark new one as overlapping
                return { ...circle, background: "red" }; // Mark old one as overlapping
            }
            return circle;
        });

        setCircles([...updatedPrevCircles, newCircle]);
    }

    return (
        <div style={{
            width : "100vw",
            height: "100vh",
            position: "relative"
        }}
          onClick={handleViewClick}
        >{
            circles && circles.map((currCircle, index) => {
                return <Circle key={index} config={currCircle} />
            })
        }
        </div>
    )
}

function Circle({ config }) {
    return (
        <div style={{
            position: "absolute",
            top: config.top + "px",    // Add "px" unit
            left: config.left + "px",  // Add "px" unit
            backgroundColor: config.background,
            width: 2 * RADIUS + "px",
            height: 2 * RADIUS + "px",
            borderRadius: "50%"
        }} />
    )
}