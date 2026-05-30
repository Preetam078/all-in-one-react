import { useState } from "react";
import LAYOUT from "./constant";

export default function Threatre() {
    const [selectedSeats, setSelectedSeats] = useState(new Set());
    const [bookedSeats, setBookedSeats] = useState(new Set());

    const handleBook = () => {
        setBookedSeats(new Set([...bookedSeats, ...selectedSeats]));
        setSelectedSeats(new Set());
    };
    const handleClear = () => {
        setSelectedSeats(new Set());
    };

    const handleReset = () => {
        setSelectedSeats(new Set());
        setBookedSeats(new Set());
    };

    const handleSeatClick = (r, c) => {
        const seatId = `${r}-${c}`;
        if (bookedSeats.has(seatId)) return;

        const newSelection = new Set(selectedSeats);
        if (newSelection.has(seatId)) {
            newSelection.delete(seatId);
        } else {
            newSelection.add(seatId);
        }
        setSelectedSeats(newSelection);
    }



    return (
        <div style={{
            padding: "20px",
            textAlign: "center"
        }}>
            <h2>Cinema Seat Booking</h2>

            <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "20px" }}>
                <div><span className="seat available"></span> Available</div>
                <div><span className="seat selected"></span> Selected</div>
                <div><span className="seat booked"></span> Booked</div>
            </div>

            <div style={{
                width: '300px', height: '30px', background: '#ccc', margin: '0 auto 40px',
                borderRadius: '50% 50% 0 0', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }}>Screen</div>

            <div style={{
                display: "inline-grid",
                gridTemplateColumns: `repeat(${LAYOUT[0].length}, 20px)`,
                gap: '5px',
                padding: '10px',
                background: '#f9f9f9',
                borderRadius: '8px'
            }}>
                {
                    LAYOUT.map((row, r) => row.map((val, c) => {
                        const seatId = `${r}-${c}`;
                        const isSeat = val === 1;
                        const isBooked = bookedSeats.has(seatId);
                        const isSelected = selectedSeats.has(seatId);

                        if (!isSeat) return <div key={seatId} style={{ width: '20px' }} />;

                        return (
                            <div
                                key={seatId}
                                onClick={() => handleSeatClick(r, c)}
                                className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
                            />
                        )
                    }))
                }
            </div>

            <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <button onClick={handleBook} disabled={selectedSeats.size === 0} className="btn book">Book</button>
                <button onClick={handleClear} className="btn clear">Clear Selection</button>
                <button onClick={handleReset} className="btn reset">Reset Layout</button>
            </div>


            <style>{`
              .seat {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          cursor: pointer;
          display: inline-block;
          border: 1px solid #999;
        }
        .available { background: #fff; }
        .selected { background: #ffc107; border-color: #ffc107; }
        .booked { background: #dc3545; border-color: #dc3545; cursor: not-allowed; }
            `}</style>
        </div>
    )
}