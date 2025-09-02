import React from "react"
import Task from "./task"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Doc } from "@/convex/_generated/dataModel"
import { useToast } from "./use-toast"


export default function Tasks({ items }: any) {

    const check_todo = useMutation(api.operations.check_todo)
    const uncheck_todo = useMutation(api.operations.uncheck_todo)
    const toast = useToast()

    const handle_on_change_todo = (task: Doc<"tasks">) => {
        if (task.completed) {
            uncheck_todo({ id: task._id })
        }
        else {
            check_todo({ id: task._id })
            toast.toast({
                title: "Task completed",
                description: "You've successfuly completed one task",
                duration: 2000
            })
        }
    }

    return items.map((task: Doc<"tasks">, index: any) => <Task key={task._id} data={task} handle_on_change={() => handle_on_change_todo(task)}></Task>)
}
