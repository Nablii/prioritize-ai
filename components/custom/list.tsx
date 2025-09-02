"use client"

import React, { JSX, useState } from "react"
import { useForm } from "react-hook-form"
import { ReactMutation, useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { CircleCheckBig, PlusCircle, MinusCircle } from "lucide-react"
import Tasks from "./tasks"
import { AddTaskWrapper } from "./add-task"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { toast } from "./use-toast"
import { FunctionReference } from "convex/server"
import { Id } from "@/convex/_generated/dataModel"

const TaskList = (): JSX.Element => {
    const [show_project_form, set_show_project_form] = useState<boolean>(false)
    const [show_label_form, set_show_label_form] = useState<boolean>(false)

    const tasks: Array<any> = useQuery(api.operations.get_tasks) ?? []
    const complete_tasks: Array<any> = useQuery(api.operations.complete_tasks) ?? []
    const incomplete_tasks: Array<any> = useQuery(api.operations.incomplete_tasks) ?? []
    const total_tasks: number = useQuery(api.operations.total_tasks) ?? 0
    const all_projects: Array<any> = useQuery(api.operations.get_projects) ?? []

    const create_project: ReactMutation<FunctionReference<"mutation", "public", { name: string }, Id<"projects"> | null, string | undefined>> = useMutation(api.operations.create_project)
    const create_label: ReactMutation<FunctionReference<"mutation", "public", { name: string }, Id<"labels"> | null, string | undefined>> = useMutation(api.operations.create_label)

    const {
        register: register_project,
        handleSubmit: handle_submit_project,
        reset: reset_project,
        formState: { errors: project_errors },
    } = useForm<{ project_name: string }>()

    const {
        register: register_label,
        handleSubmit: handle_submit_label,
        reset: reset_label,
        formState: { errors: label_errors },
    } = useForm<{ label_name: string }>()

    const on_submit_project = async (data: { project_name: string }): Promise<void> => {
        if (!data.project_name.trim()) return
        await create_project({ name: data.project_name.trim() })
        toast({
            title: "Created a project",
            duration: 3000,
        })
        reset_project()
        set_show_project_form(false)
    }

    const on_submit_label = async (data: { label_name: string }): Promise<void> => {
        if (!data.label_name.trim()) return
        await create_label({ name: data.label_name.trim() })
        toast({
            title: "Created a label",
            duration: 3000,
        })
        reset_label()
        set_show_label_form(false)
    }

    if (
        tasks === undefined ||
        complete_tasks === undefined ||
        incomplete_tasks === undefined ||
        all_projects === undefined
    ) {
        return <p>Loading...</p>
    }

    const group_by_project = (task_array: typeof tasks): Record<string, any> => {
        return task_array.reduce((acc: Record<string, typeof tasks>, task) => {
            const project_id: Id<"projects"> = task.project_id
            if (!acc[project_id]) acc[project_id] = []
            acc[project_id].push(task)
            return acc
        }, {})
    }

    const incomplete_grouped = group_by_project(incomplete_tasks)
    const complete_grouped = group_by_project(complete_tasks)

    return (
        <div className="xl:px-40">
            <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold md:text-2xl">Tasks</h1>
            </div>

            <div className="flex flex-col gap-1 py-4">
                {Object.entries(incomplete_grouped).map(([project_id, project_tasks]) => {
                    const project = all_projects.find(p => p._id === project_id)
                    return (
                        <div key={project_id} className="mb-6">
                            <h2 className="text-md font-semibold mb-2">
                                {project?.name ?? "No Project"}
                            </h2>
                            <Tasks items={project_tasks} />
                        </div>
                    )
                })}
            </div>

            <AddTaskWrapper />

            <hr />

            <div className="flex flex-col gap-1 py-4">
                {Object.entries(complete_grouped).map(([project_id, project_tasks]) => {
                    const project = all_projects.find(p => p._id === project_id)
                    return (
                        <div key={project_id} className="mb-6">
                            <h2 className="text-md font-semibold mb-2">
                                {project?.name ?? "No Project"}
                            </h2>
                            <Tasks items={project_tasks} />
                        </div>
                    )
                })}
            </div>

            <div className="flex items-center gap-1 text-sm text-muted-foreground py-4">
                <CircleCheckBig className="h-4 w-4" />
                <span>{total_tasks}</span>
                <span className="capitalize">
                    completed task{total_tasks === 1 ? "" : "s"}
                </span>
            </div>

            <hr />

            <div className="pt-4 pb-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-md font-semibold">Create Project</h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => set_show_project_form(prev => !prev)}
                    >
                        {show_project_form ? <MinusCircle className="h-5 w-5" /> : <PlusCircle className="h-5 w-5" />}
                    </Button>
                </div>
                {show_project_form && (
                    <form onSubmit={handle_submit_project(on_submit_project)} className="flex items-center gap-2">
                        <Input
                            type="text"
                            placeholder="Project name..."
                            {...register_project("project_name", { required: "Project name is required" })}
                            className="flex-1"
                        />
                        <Button type="submit" variant="outline">Add</Button>
                    </form>
                )}
                {project_errors.project_name && (
                    <p className="text-xs text-red-500 mt-1">{project_errors.project_name.message}</p>
                )}
            </div>

            <div className="pt-2 pb-4">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-md font-semibold">Create Label</h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => set_show_label_form(prev => !prev)}
                    >
                        {show_label_form ? <MinusCircle className="h-5 w-5" /> : <PlusCircle className="h-5 w-5" />}
                    </Button>
                </div>
                {show_label_form && (
                    <form onSubmit={handle_submit_label(on_submit_label)} className="flex items-center gap-2">
                        <Input
                            type="text"
                            placeholder="Label name..."
                            {...register_label("label_name", { required: "Label name is required" })}
                            className="flex-1"
                        />
                        <Button type="submit" variant="outline">Add</Button>
                    </form>
                )}
                {label_errors.label_name && (
                    <p className="text-xs text-red-500 mt-1">{label_errors.label_name.message}</p>
                )}
            </div>
        </div>
    )
}

export default TaskList
