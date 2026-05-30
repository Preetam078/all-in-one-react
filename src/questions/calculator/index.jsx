import { useState } from "react";
import Button from "./components/button";
import { buttonLayout } from "./data";

const BUTTON_LAYOUT = buttonLayout;

export default function Calculator() {

    const [todoCal, setTodoCal] = useState([]);

    const getAnswer = () => {
        const newTodoCal = [...todoCal];
        while (newTodoCal.length > 1) {
            const second = newTodoCal.pop();
            const operator = newTodoCal.pop();
            const first = newTodoCal.pop();
            let calc = 0;
            switch (operator) {
                case "+":
                    calc = first + second
                    break;
                case "-":
                    calc = first - second
                    break;
                case "/":
                    calc = first / second
                    break;
                case "*":
                    calc = first * second
                    break;
            }
            newTodoCal.push(calc);
        }
        setTodoCal(newTodoCal)
    }

    const handleButtonClick = (keyName) => {
        if (keyName === "=") {
            getAnswer()
            return;
        }

        const newTodoCal = [...todoCal]
        if (!isNaN(parseInt(keyName))) {
            if (newTodoCal.length > 0) {
                if (isNaN(newTodoCal[newTodoCal.length - 1])) {
                    newTodoCal.push(parseInt(keyName))
                }
                else {
                    const curr = newTodoCal.pop();
                    newTodoCal.push(curr * 10 + parseInt(keyName));
                }
            }
            else {
                newTodoCal.push(parseInt(keyName))
            }
        }
        else {
            if (!isNaN(newTodoCal[newTodoCal.length - 1]))
                newTodoCal.push(keyName)
        }
        setTodoCal(newTodoCal);
    }

    console.log("setting ...", todoCal)

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: "300px", border: "1px solid black", height: "100px", marginLeft: "10px", marginBottom: "10px", fontSize: "24px", padding: "20px, 15px" }}>
                {
                    todoCal.map((curr, index) => {
                        return <span key={index}>{curr}</span>
                    })
                }
            </div>
            <div style={{ width: "300px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: "5px", rowGap: "5px" }}>
                {
                    BUTTON_LAYOUT.map((curr, index) => {
                        return (
                            <Button
                                keyName={curr}
                                key={index}
                                handleClick={handleButtonClick}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}