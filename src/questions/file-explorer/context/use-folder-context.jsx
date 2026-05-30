import { createContext, useContext, useState } from "react";
import { data } from "../constant";

export const FolderContext = createContext();

export const FolderContextProvider = ({ children }) => {

    const [folderData, setFolderData] = useState(data)


    const insertNode = (tree, parentId, newNode) => {
        if (tree.id === parentId) {
            return {
                ...tree,
                child: [newNode, ...tree.child]
            };
        }

        const updatedChildren = tree.child.map((childNode) =>
            insertNode(childNode, parentId, newNode)
        );

        return {
            ...tree,
            child: updatedChildren
        };
    };
    const addNewNode = (nodeName, parentNode) => {

        const newNode = {
            id: Date.now(),
            label: nodeName.value,
            isFolder: nodeName.isFolderType || false,
            child: []
        };
        setFolderData((prevData) => insertNode(prevData, parentNode.id, newNode));
    }

    const deleteNode = (tree, nodeId) => {
        if (tree.id === nodeId) {
            return null; 
        }
        const filteredChildren = tree.child.filter((childNode) => childNode.id !== nodeId);
        const updatedChildren = filteredChildren.map((childNode) =>
            deleteNode(childNode, nodeId)
        );

        return {
            ...tree,
            child: updatedChildren
        };
    }

    const deleteElement = (nodeId) => {
        setFolderData((prevData) => deleteNode(prevData, nodeId));
    }

    const editNode = (tree, id, value) => {
        if(tree.id === id) {
            return {
                ...tree,
                label: value
            }
        }

        const updatedChildren = tree.child.map((children) => 
            editNode(children, id, value)
        )
        return {
            ...tree,
            child: updatedChildren
        }
    }

    const editNodelabel = (editValue, folderData) => {
        setFolderData((prevData) => editNode(prevData, folderData.id, editValue))
    }

    return (
        <FolderContext.Provider
            value={{ folderData, addNewNode, deleteElement, editNodelabel }}
        >
            {children}
        </FolderContext.Provider>
    )
}

export const useFolderContext = () => {
    return useContext(FolderContext);
}