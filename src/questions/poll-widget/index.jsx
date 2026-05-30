import { OPTIONS } from "./constant";
import { PollContextProvider } from "./poll-context";
import PollWidget from "./poll-widget";

export default function PollWidgetMain () {
    return  (
        <PollContextProvider>
            <PollPage />
        </PollContextProvider>
    )
}

function PollPage () {
    return (
        <div 
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent:"center",
            height: "100vh"
          }}
        >
            <PollWidget 
              title="What's your favorite UI framework?"
            />
        </div>
    )
}