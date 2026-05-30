import { useEffect, useRef } from "react"

export default function Checkbox({
    currCheck,
    onChange
}) {

    // const checkboxRef = useRef();

    // const allChecked =
    //     currCheck.Children?.length > 0 && currCheck.Children.every((c) => c.isChecked);
    // const someChecked =
    //     currCheck.Children?.length > 0 &&
    //     currCheck.Children.some((c) => c.isChecked);

    // const isIndeterminate = !allChecked && someChecked;

    // useEffect(() => {
    //     if (checkboxRef.current) {
    //         checkboxRef.current.indeterminate = isIndeterminate;
    //     }
    // }, [isIndeterminate])

    return (
        <div style={{ marginLeft: "10px", marginTop: "10px" }}>
            <input
                type="checkbox"
            // ref={checkboxRef}
                checked={currCheck.isChecked}
                onChange={(e) => { onChange(currCheck, e.target.checked) }}
            />
            <span>{currCheck.name}</span>
            <div style={{ marginLeft: "10px" }}>
                {
                    currCheck.Children && currCheck.Children?.map((currChild) => (
                        <Checkbox key={currChild.id} currCheck={currChild} onChange={onChange} />
                    ))
                }
            </div>
        </div>
    )
}