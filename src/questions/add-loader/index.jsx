import { useState } from "react"
import Loader from "./loader";

export default function AddLoader() {
    const [loaderCount, setLoaderCount] = useState(0);
    const [activeLoader, setActiveLoader] = useState(-1);

    const handleCountClick = () => {
        setLoaderCount((prevCount) => prevCount + 1);
        if (activeLoader === -1) {
            setActiveLoader(0);
        }
    }

    return (
        <div style={{
            height: "100vh",
            width: "100%",
            display: "flex",
            alignItems: "start",
            justifyContent: "center",
            paddingTop: "100px"
        }}>
            <div style={{
                width: "500px",
            }}>
                <button style={{
                    padding: "10px",
                    border: "none"
                }}
                    onClick={handleCountClick}
                >Add +
                </button>
                {
                    Array.from({ length: loaderCount })?.map((current, index) => {
                        return <Loader
                            key={index}
                            activeLoader={activeLoader}
                            index={index}
                            setActiveLoader={setActiveLoader} />
                    })
                }
            </div>
        </div>
    )
}