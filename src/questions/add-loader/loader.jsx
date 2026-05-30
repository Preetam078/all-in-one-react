import { useEffect, useState } from "react"

export default function Loader ({
    index, 
    activeLoader,
    setActiveLoader = () => {}
}) {

    const [loaderWidth, setLoaderWidth] = useState(0);

useEffect(() => {
        let timer;
        if (activeLoader === index && loaderWidth < 100) {
            timer = setInterval(() => {
                setLoaderWidth((prevWidth) => {
                    if (prevWidth >= 100) {
                        clearInterval(timer);
                        return 100;
                    }
                    return prevWidth + 1;
                });
            }, 20);
        }

        return () => clearInterval(timer);
    }, [activeLoader, index, loaderWidth]);


    useEffect(() => {
        if (loaderWidth === 100 && activeLoader === index) {
            setActiveLoader(index + 1);
        }
    }, [loaderWidth, index, activeLoader, setActiveLoader]);
    return (
        <div style={{
            width: "100%",
            height: "10px",
            border: "1px solid black",
            borderRadius: "20px",
            marginTop: "30px",
            position: "relative",
            overflow: "hidden"
        }}>
            <div
              style={{
                position: "absolute",
                width: `${loaderWidth}%`,
                height: "10px",
                backgroundColor: "blue"
              }}
            ></div>
        </div>
    )
}