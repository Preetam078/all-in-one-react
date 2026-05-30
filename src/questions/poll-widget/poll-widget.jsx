import React from "react";
import VoteContainer from "./vote-container";
import { usePollContext } from "./poll-context";

export default function PollWidget({
    title = "",
}) {
    const { voteStatus } = usePollContext();

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "30px"
        }}>
            {
                title && <h1>{title}</h1>
            }
            <div style={{
                width: "400px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
            }}>
                {
                    voteStatus && voteStatus?.map((currVoteConfig) => {
                        return <VoteContainer 
                           key={currVoteConfig.id}
                           config={currVoteConfig}
                        />
                    })
                }
            </div>
        </div>
    )
}