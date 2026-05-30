import { useState } from "react";

export default function StarRating({ totalRating = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <div className="star-container">
        {[...Array(totalRating)].map((_, index) => {
          const starValue = index + 1;
          return (
            <Star
              key={index}
              // Logical OR (||) ensures hover takes precedence over the clicked rating
              filled={starValue <= (hover || rating)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(starValue)}
            />
          );
        })}
      </div>
      
      {/* Requirement: Print the number of selected stars */}
      <div style={{ marginTop: "10px", fontSize: "1.5rem" }}>
        {rating > 0 ? `Rating: ${rating}` : "No rating selected"}
      </div>
    </div>
  );
}

// Fixed the missing 'return' here
function Star({ filled, onMouseEnter, onMouseLeave, onClick }) {
  return (
    <i
      className={`fa ${filled ? "fa-star" : "fa-star-o"}`}
      style={{
        fontSize: "2rem",
        cursor: "pointer",
        color: filled ? "#ffbc0b" : "#ccc",
        marginRight: "5px",
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    />
  );
}