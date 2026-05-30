import { ModalContextProvider, useModal } from "./hooks/use-model"

export default function PriorityModal() {
    return (
        <ModalContextProvider>
            <Page />
        </ModalContextProvider>
    );
}

function Page() {
    const { openModal, closeAll, activeModals } = useModal();

    return (
        <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
            <h2>Modal Priority Manager</h2>
            <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
                <button 
                    onClick={() => openModal({ priority: 1 })} 
                    style={{ padding: "12px 20px", cursor: "pointer" }}
                >
                    Low Priority (Stackable)
                </button>
                <button 
                    onClick={() => openModal({ priority: 2 })} 
                    style={{ padding: "12px 20px", cursor: "pointer", backgroundColor: "#000", color: "#fff" }}
                >
                    High Priority (Clears Low)
                </button>
                
                {activeModals.length > 0 && (
                    <button 
                        onClick={closeAll} 
                        style={{ padding: "12px 20px", cursor: "pointer", color: "red", border: "1px solid red" }}
                    >
                        Close All ({activeModals.length})
                    </button>
                )}
            </div>
        </div>
    );
}