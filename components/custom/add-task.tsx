import { Plus } from "lucide-react"
import React, { Dispatch, JSX, useState } from "react"
import TaskForm from "./task-form"

export const AddTaskWrapper = (): JSX.Element => {
    const [show_add_task, set_show_add_task] = useState<boolean>(false)
    return show_add_task ? <TaskForm trigger={set_show_add_task} /> : <AddTaskButton trigger={() => set_show_add_task(true)} />
}

const AddTaskButton = ({ trigger }: {trigger: Dispatch<React.SetStateAction<boolean>>}): JSX.Element => {
    return (
        <button className="flex flex-1 mb-2" onClick={() => trigger(false)}>
            <div className="flex flex-col items-center justify-center gap-1 text-center">
                <div className="flex items-center gap-2 justify-content">
                    <Plus className="h-6 w-6 fill-primary text-[#61450f] hover:bg-primary hover:rounded-xl hover:text-white" />
                    <h3 className="text-base font-light tracking-tight text-foreground/70">Add Task</h3>
                </div>
            </div>
        </button>
    )
}

export default AddTaskButton