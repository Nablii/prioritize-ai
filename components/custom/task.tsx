"use client"

import { useState } from "react"
import { Checkbox } from "../ui/checkbox"
import { Doc, Id } from "@/convex/_generated/dataModel"
import { CalendarDays, Flag, Folder, Tag, X } from "lucide-react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"

interface TaskProps {
    data: Doc<"tasks">
    handle_on_change: () => void
}

export default function Task({
    data,
    handle_on_change,
}: TaskProps) {

    const [isVisible, setIsVisible] = useState(true)
    const [showDialog, setShowDialog] = useState(false)

    const project_id = data.project_id
    const label_id = data.label_id

    const get_project_by_id = useQuery(api.operations.get_project_by_id, { project_id })
    const get_label_by_id = useQuery(api.operations.get_label_by_id, { label_id })

    const delete_task_mutation = useMutation(api.operations.delete_task)
    const check_todo_mutation = useMutation(api.operations.check_todo)

    const handle_remove = async () => {
        try {
            await delete_task_mutation({ task_id: data._id })
            setIsVisible(false)
        } catch (error) {
            console.log("Failed to delete task")
        }
    }

    const handle_check = async () => {
        try {
            await check_todo_mutation({ id: data._id })
            handle_on_change()
        } catch (error) {
            console.log("Error occurred while checking task completion.")
        }
    }

    const date = new Date(data.due_date)
    const todo_details = {
        name: data.task_name,
        description: data.description,
        priority: data.priority === undefined ? "" : data.priority.toString(),
        date: `${String(date.getDate()).padStart(2, "0")}/${String(
            date.getMonth() + 1
        ).padStart(2, "0")}/${date.getFullYear()}`,
        project_name: get_project_by_id?.name ?? "No Project",
        label_name: get_label_by_id?.name ?? "No Label"
    }

    return (
        <>
            <div
                key={data._id}
                className={`flex items-center space-x-2 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"
                    }`}
            >
                <Checkbox
                    id={`todo-${data._id}`}
                    className="w-6 h-6 [&>svg]:w-4 [&>svg]:h-4 rounded-full"
                    checked={data.completed}
                    onCheckedChange={handle_check}
                />

                <div className="flex items-center space-x-2 cursor-pointer mb-2 rounded-md" onClick={() => setShowDialog(true)}>
                    <span className="text-sm bg-[#d6c0a2] font-medium leading-none text-left px-4 py-2 rounded-md">{todo_details.name}</span>
                    <span className="text-sm bg-[#d6c0a2] px-3 py-1 rounded-md">{todo_details.label_name}</span>
                </div>

                <button
                    onClick={handle_remove}
                    className="bg-[#d6c0a2] hover:text-red-800 transition-colors cursor-pointer rounded-full p-1 mb-2"
                    aria-label="Delete task"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {showDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
                    <div className="bg-[#f6ebd6] dark:bg-zinc-900 p-12 rounded-3xl shadow-2xl w-full max-w-4xl space-y-10 animate-in fade-in zoom-in-95 relative">

                        <button
                            onClick={() => setShowDialog(false)}
                            className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="space-y-2">
                            <h2 className="text-4xl font-extrabold">{todo_details.name}</h2>
                            <p className="text-lg text-muted-foreground">
                                Task Details
                            </p>
                        </div>

                        <section>
                            <h3 className="text-xl font-semibold mb-2">Description</h3>
                            <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 bg-muted/20 dark:bg-muted/10 p-4 rounded-lg whitespace-pre-line">
                                {todo_details.description}
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-4">Task Details</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border border-muted rounded-xl p-6 bg-muted/10 dark:bg-muted/5">
                                <DetailItem
                                    icon={<Flag className="w-5 h-5" />}
                                    label="Priority"
                                    value={todo_details.priority}
                                    badge
                                />
                                <DetailItem
                                    icon={<CalendarDays className="w-5 h-5" />}
                                    label="Due Date"
                                    value={todo_details.date}
                                    badge
                                />
                                <DetailItem
                                    icon={<Folder className="w-5 h-5" />}
                                    label="Project"
                                    value={todo_details.project_name}
                                    badge
                                />
                                <DetailItem
                                    icon={<Tag className="w-5 h-5" />}
                                    label="Label"
                                    value={todo_details.label_name}
                                    badge
                                />
                            </div>
                        </section>

                        <div className="text-right pt-4">
                            <button
                                onClick={() => setShowDialog(false)}
                                className="px-6 py-3 bg-[#d6c0a2] rounded-xl text-base font-semibold transition"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

const DetailItem = ({
    icon,
    label,
    value,
    badge = false,
}: {
    icon: React.ReactNode
    label: string
    value: string
    badge?: boolean
}) => (
    <div className="flex items-start space-x-4">
        <div className="text-muted-foreground pt-1">{icon}</div>
        <div>
            <p className="text-sm text-muted-foreground mb-1">{label}</p>
            {badge ? (
                <span className="inline-block px-3 py-1 rounded-full bg-[#d6c0a2] text-sm font-semibold">
                    {value}
                </span>
            ) : (
                <p className="text-base font-semibold">{value}</p>
            )}
        </div>
    </div>
)
