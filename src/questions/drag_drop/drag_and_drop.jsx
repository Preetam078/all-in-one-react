import { useState } from "react"

export default function DragAndDrop() {

    const STATUS = {
        TODO: "TODO",
        DOING: "DOING",
        DONE: "DONE"
    }

    const [value, setValue] = useState("");
    const [tasks, setTasks] = useState([]);
    const [dragTask, setDragTask] = useState(null);
    const [updateItem, setUpdateItem] = useState(null)

    const handleChange = (e) => {
        setValue(e.target.value)
    }

    const handleKeyDown = (e) => {
        if (e.keyCode === 13) {

            if (updateItem) {
                let copyTask = [...tasks]
                copyTask = copyTask.filter((item) => {
                    if (updateItem.id === item.id) {
                        item.title = value
                    }

                    return item
                })
                setTasks(copyTask)
                setUpdateItem(null)
            }
            else {
                const obj = {
                    title: value,
                    status: STATUS.TODO,
                    id: Date.now()
                }
                setTasks((prev) => [obj, ...prev]);
            }
            setValue("")
        }
    }

    const handleDrag = (e, task) => {
        setDragTask(task)
    }

    const handleOnDragOver = (e) => {
        e.preventDefault();
    }

    const handleDragAndDrop = (status) => {
        let copyTask = [...tasks]
        copyTask = copyTask.map((item) => {
            if (dragTask.id === item.id) {
                item.status = status
            }

            return item
        })

        setTasks(copyTask)
        setDragTask(null)
    }
    const handleOnDrop = (e) => {
        const status = e.target.getAttribute("data-status")
        handleDragAndDrop(status)
    }

    const deleteTask = (id) => {
        let copyTask = [...tasks]
        copyTask = copyTask.filter((item) => {
            return item.id !== id
        })

        setTasks(copyTask)
    }

    const updateEdit = (task) => {
        setUpdateItem(task)
        setValue(task.title)
    }

    return (
        <div>
            <h1>Task Manager</h1>
            <input type="text" value={value} onChange={handleChange}
                onKeyDown={handleKeyDown}
            />
            <div className="board">
                <div className="todo" onDragOver={handleOnDragOver}
                    onDrop={handleOnDrop} data-status={STATUS.TODO}>
                    <h2 className="todo_col">Todo</h2>
                    {
                        tasks.length > 0 && tasks.map((task) => (
                            task.status === STATUS.TODO && <div onDrag={(e) => handleDrag(e, task)} draggable key={task.id} className="task-item">
                                {task.title}
                                <div className="btns">
                                    <span className="btn" onClick={() => updateEdit(task)}>✏️</span>
                                    <span className="btn" onClick={() => deleteTask(task.id)}>🗑️</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="doing"
                    onDragOver={handleOnDragOver}
                    onDrop={handleOnDrop}
                    data-status={STATUS.DOING}
                >
                    <h2 className="doing_col">Doing</h2>

                    {
                        tasks.length > 0 && tasks.map((task) => (
                            task.status === STATUS.DOING && <div onDrag={(e) => handleDrag(e, task)} draggable key={task.id} className="task-item">
                                {task.title}
                                <div className="btns">
                                    <span className="btn" onClick={() => updateEdit(task)}>✏️</span>
                                    <span className="btn" onClick={() => deleteTask(task.id)}>🗑️</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="done" onDragOver={handleOnDragOver}
                    onDrop={handleOnDrop} data-status={STATUS.DONE}>
                    <h2 className="done_col">Done</h2>

                    {
                        tasks.length > 0 && tasks.map((task) => (
                            task.status === STATUS.DONE && <div onDrag={(e) => handleDrag(e, task)} draggable key={task.id} className="task-item">
                                {task.title}
                                <div className="btns">
                                    <span className="btn" onClick={() => updateEdit(task)}>✏️</span>
                                    <span className="btn" onClick={() => deleteTask(task.id)}>🗑️</span>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}