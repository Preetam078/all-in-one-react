import { useState } from "react"
import { useFolderContext } from "./context/use-folder-context";

export default function Folder({
    folderData
}) {

    const [expand, setExpand] = useState(false);
    const [openInput, setOpenInput] = useState(false);
    const [inputValue, setInputValue] = useState({
        value: "",
        isFolderType: false
    });
    const [showEdit, setShowEdit] = useState(false);
    const [editValue, setEditValue] = useState("");

    const {addNewNode, deleteElement, editNodelabel } = useFolderContext();

    const handleButtonClick = (e, typeFolder) => {
        e.stopPropagation();
        setInputValue({value: "", isFolderType: typeFolder});
        setExpand(true);
        setOpenInput(true);
    }

    const handleShowEdit = (e) => {
        e.stopPropagation();
        setShowEdit(prev => !prev)
        setEditValue(folderData.label)
    }

    const handleEditSubmit = (e) => {
        if(e.keyCode === 13 && editValue) {
            editNodelabel(editValue, folderData)
            setShowEdit(false);
            setEditValue("");
        }
    }

    const handleFolderClick = () => {
        setExpand((prev) => !prev);
    }

    const onSubmission = (e) => {
        if(e.keyCode === 13 && inputValue) {
            addNewNode(inputValue, folderData);
            setInputValue("");
            setOpenInput(false)
        }
    }

    const handleDelete = () => {
        deleteElement(folderData.id);
    }

    if (!folderData.isFolder) {
        return (
            <div style={{display: "flex",maxWidth: "300px", justifyContent:"space-between",fontSize: "20px", padding: "8px" }}>
                 {
                   showEdit ? <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={handleEditSubmit}
                    autoFocus
                    /> : <p>{folderData.label}</p>
                }
                <div>
                    {folderData.label && <button onClick={handleShowEdit} style={{ padding: "4px 6px", border: "none" }}>✎</button>}
                    {folderData.label && <button onClick={handleDelete} style={{ padding: "4px 6px", border: "none" }}>🗑️</button>}
                </div>
            </div>
        )
    }

    return (
        <div>
            <div onClick={handleFolderClick} style={{ cursor: "pointer", maxWidth: "300px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px", backgroundColor: "wheat", fontSize: "20px" }}>
                {
                   showEdit ? <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={handleEditSubmit}
                    autoFocus
                    /> : <p>{folderData.label}</p>
                }
                <div style={{ display: "flex", gap: "10px" }}>

                    <button onClick={handleShowEdit} style={{ padding: "4px 6px", border: "none" }}>✎</button>
                    <button onClick={handleDelete} style={{ padding: "4px 6px", border: "none" }}>🗑️</button>
                    <button onClick={(e) => handleButtonClick(e,false)} style={{ padding: "4px 6px", border: "none" }}>file+</button>
                    <button onClick={(e) => handleButtonClick(e,true)}  style={{ padding: "4px 6px", border: "none" }}>folder+</button>
                </div>
            </div>
            {
                openInput &&  <input
                type="text"
                value={inputValue.value}
                onChange={(e) => {setInputValue(prev => ({...prev, value: e.target.value}))}}
                style={{ padding: "8px", width: "300px", fontSize: "20px"}}
                autoFocus
                onBlur={() => setOpenInput(false)}
                onKeyDown={onSubmission}
            />
            }
           
            {
                expand && <div style={{
                    paddingLeft: "20px"
                }}>
                    {
                        folderData.child && folderData.child.map((currChild) => (
                            <Folder folderData={currChild} key={currChild.id} />
                        ))
                    }
                </div>
            }
        </div>
    )
}