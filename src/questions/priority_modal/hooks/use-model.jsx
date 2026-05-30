import { createContext, useContext, useState } from "react";
import Modal from "../modal";

export const ModalContext = createContext();

export const ModalContextProvider = ({ children }) => {
    const [activeModals, setActiveModals] = useState([]);

    // Logic: If a high priority modal opens, it clears lower priority ones
    const openModal = (modalConfig) => {
        const newModal = {
            ...modalConfig,
            id: Date.now(),
        };

        setActiveModals((prev) => {
            return prev
                .filter((m) => m.priority >= newModal.priority)
                .concat(newModal);
        });
    };

    const closeModal = (id) => {
        setActiveModals((prev) => prev.filter((m) => m.id !== id));
    };

    const closeAll = () => setActiveModals([]);

    return (
        <ModalContext.Provider value={{ activeModals, openModal, closeModal, closeAll }}>
            {children}
            
            {/* Modal Overlay Layer */}
            <div style={{
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 9999,
                pointerEvents: activeModals.length > 0 ? "auto" : "none"
            }}>
                {activeModals.map((modal) => (
                    <Modal 
                        key={modal.id} 
                        modal={modal} 
                        onClose={() => closeModal(modal.id)} 
                    />
                ))}
            </div>
        </ModalContext.Provider>
    );
};

export function useModal() {
    const context = useContext(ModalContext);
    if (!context) throw new Error("useModal must be used within Provider");
    return context;
}