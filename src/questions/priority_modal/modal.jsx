export default function Modal({ modal, onClose }) {
    if (!modal) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0, left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)", // Dim background
        }}>
            <div style={{
                backgroundColor: "white",
                padding: "24px",
                borderRadius: "8px",
                width: "300px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
            }}>
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px"
                }}>
                    <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>
                        {modal.priority === 1 ? "Low" : "High"} Priority
                    </span>
                    <button 
                        onClick={onClose} 
                        style={{ border: "none", background: "none", cursor: "pointer", fontSize: "18px" }}
                    >✕</button>
                </div>

                <p style={{ marginBottom: "30px", color: "#666" }}>
                    This is a {modal.priority === 1 ? "standard" : "critical"} action modal.
                </p>
                
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={onClose} style={{ padding: "8px 16px", cursor: "pointer" }}>
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: modal.priority === 2 ? "#d32f2f" : "#000",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer"
                        }}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}