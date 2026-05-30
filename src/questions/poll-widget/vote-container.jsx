import { useMemo } from "react";
import { usePollContext } from "./poll-context"

export default function VoteContainer ({
    config = {}
}) {

    const {onVote, totalVotes} = usePollContext();

    const percentage = useMemo(() => {
        return Math.floor((config.vote / totalVotes) * 100);
    },[config.vote, totalVotes])

    console.log(`${config.label} --> ${percentage}`)

    const handleButtonClick = () => {
        onVote(config)
    }

    return (
        <div style={{
            marginBottom: "30px"
        }}>
            <button style={{
                width: "100%",
                padding: "10px",
            }}
            onClick={handleButtonClick}
            >{config.label}</button>
            <div style={{
                width: "100%",
                height: "10px",
                border: "1px solid black",
                borderRadius: "10px",
                marginTop: "10px",
                position: "relative",
                overflow: "hidden",
            }}>
                <div style={{
                    position: "absolute",
                    width: `${percentage}%`,
                    height: "10px",
                    backgroundColor: config.color,
                    transition: "width 300ms ease-in-out"
                }}
                ></div>
            </div>
            <div style={{
                display: "flex",
                justifyContent: "space-between"
            }}>
                <span>{config.vote} {config.vote > 1 ? "votes": "vote"}</span>
                <span>{isNaN(percentage) ? "0" : percentage}%</span>
            </div>
        </div>
    )
}