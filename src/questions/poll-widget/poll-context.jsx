import { createContext, useContext, useState } from "react";
import { OPTIONS } from "./constant";

const PollContext = createContext();

export const PollContextProvider = ({ children }) => {
    const [voteStatus, setVoteStatus] = useState(() => createVoteOptionConfig());
    const [totalVotes, setTotalVotes] = useState(0);

    function createVoteOptionConfig () {
        const optionConfig = OPTIONS.map((currOption) => ({
            ...currOption, 
            vote: 0
        }))
        return optionConfig
    }
    

    const onVote = (voteOption) => {
        const newVoteStatus = [...voteStatus]
        newVoteStatus.forEach((currVoteOption) => {
            if(currVoteOption.id === voteOption.id) {
                currVoteOption.vote = currVoteOption.vote + 1
            }
        })
        setTotalVotes((prev) => prev + 1);

        setVoteStatus(newVoteStatus);
    }
    return (
        <PollContext.Provider
            value={{
                voteStatus,
                onVote,
                totalVotes
            }}
        >
            {children}
        </PollContext.Provider>
    )
}

export const usePollContext = () => {
    return useContext(PollContext);
}