import { useState } from "react";
import Checkbox from "./checkbox";
import { checkboxData } from "./data";

export default function NestedCheckbox() {

    const [checkbox, setCheckbox] = useState(checkboxData)

    const handleCheckBoxClick = (targetNode, isChecked) => {
        const newCheckBox = JSON.parse(JSON.stringify(checkbox));

       const updateTreeDown = (node, checkedValue) => {
            node.isChecked = checkedValue;
            if (node.Children) {
                node.Children.forEach((child) => updateTreeDown(child, checkedValue));
            }
        };
        function findAndUpdate(nodes) {
            for (const node of nodes) {
                if (node.id === targetNode.id) {
                    updateTreeDown(node, isChecked);
                    return true;
                }
                
                if (node.Children && node.Children.length > 0) {
                    if (findAndUpdate(node.Children)) {
                        node.isChecked = node.Children.every((child) => child.isChecked);
                        return true;
                    }
                }
            }
            return false;
        }

        findAndUpdate(newCheckBox);
        setCheckbox(newCheckBox);
    }

    return (
        <>
            {
                checkbox && checkbox?.map((currCheck) => (
                    <Checkbox key={currCheck.id} currCheck={currCheck} onChange={handleCheckBoxClick} />
                ))
            }
        </>
    )
}