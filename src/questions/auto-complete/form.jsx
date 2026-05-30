import { useState } from "react"
import { BANK_UPI_HANDLES, NOOP } from "./constant"

export default function Form() {

    const [upiId, setUpiId] = useState("")
    const [prediction, setPrediction] = useState("")
    const [predictions, setPredictions] = useState([]);

    const handleUpiIdChange = (e) => {
        const {
            target: { value = "" }
        } = e
        setUpiId(value)

        if (!value.includes("@")) {
            setPrediction(value || "");
            setPredictions([])
            return
        }
        //setPrediction(value)
        const [currUserVPA, currUserBankName] = value.split("@")
        const BankNameRegex = new RegExp(`${currUserBankName}`)
        const matchedBankNames = BANK_UPI_HANDLES.filter((currBank) => {
            return BankNameRegex.test(currBank)
        })
        setPredictions(matchedBankNames || []);
        setPrediction(`${currUserVPA}@${matchedBankNames[0] || ""}`);
    }

    const handleKeyPressDown = (e) => {
        const { which = -1, keyCode = -1, code = "" } = e
        const isRightArrowClick = which === 39 ||
            keyCode === 39 || code.toLowerCase() === "arrowright";

        if (isRightArrowClick) {
            setUpiId(prediction);
            setPredictions([]);
        }
    }

    return (
        <form>
            <div>
                <input
                    style={{
                        width: "100%",
                        padding: "20px 10px",
                        color: "#000",
                        borderColor: "transparent",
                        outline: "none",
                        background: "transparent",
                        borderBottom: "1px solid #838080",
                        position: "absolute",
                        zIndex: "-1",
                        top: "0",
                        left: "0",
                        opacity: "0.5"
                    }}
                    type="text"
                    value={prediction}
                    onChange={NOOP}
                />
                <input
                    style={{
                        width: "100%",
                        padding: "20px 10px",
                        color: "#000",
                        borderColor: "transparent",
                        outline: "none",
                        background: "transparent",
                        borderBottom: "1px solid #838080"
                    }}
                    type="text"
                    pattern=".+@.+"
                    placeholder="enter upi id"
                    autoCapitalize="off"
                    autoComplete="off"
                    spellCheck="off"
                    value={upiId}
                    onChange={handleUpiIdChange}
                    onKeyDown={handleKeyPressDown}
                />
            </div>
            <button>Pay Now</button>
            {
                predictions.length ? (
                    <ul>
                        {
                            predictions.map((curr, index) => {
                                return <li key={index}>{curr}</li>
                            })
                        }
                    </ul>
                ) : null
            }
        </form>
    )
}