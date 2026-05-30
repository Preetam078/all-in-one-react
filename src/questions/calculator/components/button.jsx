export default function Button({
    keyName,
    handleClick = () => { }
}) {
    return (
        <>
            <button
                style={{ border: "none", width: "100px", height: "100px" }}
                onClick={() => handleClick(keyName)}
            >
                {keyName}
            </button>
        </>
    )
}