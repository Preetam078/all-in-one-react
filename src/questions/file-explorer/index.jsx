import { FolderContextProvider, useFolderContext } from "./context/use-folder-context"
import Folder from "./folder";

export default function FileExplorer() {
    return (
        <FolderContextProvider>
            <Page />
        </FolderContextProvider>
    )
}

function Page() {

    const { folderData } = useFolderContext();
    return (
        <div>
            <Folder folderData={folderData} />
        </div>
    )
}