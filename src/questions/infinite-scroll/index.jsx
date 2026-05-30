import { useEffect, useState } from "react";

const DATA = [
  "Liam",
  "Olivia",
  "Noah",
  "Emma",
  "Oliver",
  "Ava",
  "Elijah",
  "Charlotte",
  "William",
  "Sophia",
  "James",
  "Amelia",
  "Benjamin",
  "Isabella",
  "Lucas",
  "Mia",
  "Henry",
  "Evelyn",
  "Alexander",
  "Harper"
];
const InfiniteScroll = () => {
    const [data, setData] = useState(DATA)
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                setData(prev => [...prev, ...DATA])
            }
        })
        observer.observe(document.querySelector("#sentinal-bottom"));
        return () => {
            observer.disconnect();
        }
    }, [data])

    return (
        <>
          <div style={{
            display: "flex",
            flexDirection: "column",
            width: "200px"
          }}>
            {
                data.map((curr, i) => (
                    <p key={i} style={{fontSize: "60px"}}>{curr}</p>
                ))
            }
            <div id="sentinal-bottom">
                {loader ? <p>Loading</p>: <span>""</span>}
            </div>
          </div>
        </>
    );
}

export default InfiniteScroll;