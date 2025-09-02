"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useToast } from "./use-toast"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CalendarIcon } from "lucide-react"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { CardFooter } from "@/components/ui/card"
import moment from "moment"
import { Id } from "@/convex/_generated/dataModel"

interface QueryResponse {
    result: string
}

const AI_API: string = "http://localhost:8000/query"

const query_api = async (input: string): Promise<QueryResponse | null> => {
    try {
        const response: Response = await fetch(AI_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ input_string: input }),
        })

        if (!response.ok) {
            throw new Error("Failed to fetch data")
        }

        const data: QueryResponse = await response.json()
        return data
    } catch (error) {
        console.error("Error querying API:", error)
        return null
    }
}

const generate_tasks = async (input: string): Promise<string[]> => {
    const result = await query_api(input)
    if (result) {
        return result.result
            .split("|")
            .map(task => task.trim())
            .filter(task => task.length > 0)
    }
    return []
}

const schema = z.object({
    task_name: z.string().min(2, { message: "Task name must be at least 2 characters." }),
    description: z.string().min(1, { message: "Description is required" }),
    due_date: z.string().min(2, { message: "A due date is required" }),
    priority: z.string().min(1, { message: "Please select a priority" }),
    project_id: z.string().min(1, { message: "Please select a Project" }),
    label_id: z.string().min(1, { message: "Please select a Label" })
})

const default_values = {
    task_name: "",
    description: "",
    priority: "1",
    due_date: new Date().toLocaleDateString("en-US"),
    project_id: "k970gw5bk0qepnvkt0r446q5897ergwp" as string,
    label_id: "k57185c3g3q4a087z7276ypar57esfd8" as string
}

const InputForm = ({ show_task }: any) => {
    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: default_values,
    })

    const projects = useQuery(api.operations.get_projects) ?? []
    const labels = useQuery(api.operations.get_labels) ?? []
    const create_todo_mutation = useMutation(api.operations.create_task)
    const toast = useToast()

    const on_submit = (data: z.infer<typeof schema>) => {
        const { task_name, description, priority, due_date, project_id, label_id } = data
        const adapted_project_id = project_id as Id<"projects">
        const adapted_label_id = label_id as Id<"labels">
        const mutation_id = create_todo_mutation({
            task_name,
            description,
            priority: parseInt(priority),
            due_date: moment(due_date).valueOf(),
            project_id: adapted_project_id,
            label_id: adapted_label_id
        })

        if (mutation_id !== undefined) {
            toast.toast({
                title: "Created a task",
                duration: 3000
            })
            form.reset({ ...default_values })
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(on_submit)} className="space-y-4 border-2 p-6 my-4 rounded-xl bg-transparent shadow-sm border-foreground/20">
                <FormField control={form.control} name="task_name" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-neutral-800">Task Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Enter task name" type="text" className="w-full px-4 py-2 border rounded-lg text-neutral-900" required {...field} />
                        </FormControl>
                        <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                )} />

                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-neutral-800">Description</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Describe the task" className="w-full px-4 py-2 border rounded-lg text-neutral-900" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                )} />

                <div className="flex gap-2 flex-col">
                    <FormField control={form.control} name="due_date" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-neutral-800">Due Date</FormLabel>
                            <FormControl>
                                <div className="relative w-full">
                                    <Input placeholder="Enter a date" type="text" className="w-full px-4 py-2 border rounded-lg text-neutral-900 pr-10" required {...field} />
                                    <CalendarIcon className="absolute top-1/2 right-3 transform -translate-y-1/2 h-5 w-5 text-neutral-500" />
                                </div>
                            </FormControl>
                            <FormMessage className="text-red-500 text-sm" />
                        </FormItem>
                    )} />

                    <FormField control={form.control} name="priority" render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel className="text-neutral-800">Priority</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="w-full px-4 py-2 border rounded-lg text-neutral-900">
                                        <SelectValue placeholder="Select Priority" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#edd8b3] rounded-lg shadow-lg">
                                    {[1, 2, 3, 4].map((item, index) => (
                                        <SelectItem key={index} value={item.toString()} className="bg-[#edd8b3] text-neutral-900">
                                            Priority {item}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-red-500 text-sm" />
                        </FormItem>
                    )} />
                </div>

                <FormField control={form.control} name="label_id" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-neutral-800">Label</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger className="w-full px-4 py-2 border rounded-lg text-neutral-900">
                                    <SelectValue placeholder="Select Label" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#edd8b3] rounded-lg shadow-lg">
                                {labels.map((label, index) => (
                                    <SelectItem key={index} value={label._id} className="bg-[#edd8b3] text-neutral-900">
                                        {label.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                )} />

                <FormField control={form.control} name="project_id" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-neutral-800">Project</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger className="w-full px-4 py-2 border rounded-lg text-neutral-900">
                                    <SelectValue placeholder="Select Project" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#edd8b3] rounded-lg shadow-lg">
                                {projects.map((project, index) => (
                                    <SelectItem key={index} value={project._id} className="bg-[#edd8b3] text-neutral-900">
                                        {project.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage className="text-red-500 text-sm" />
                    </FormItem>
                )} />

                <CardFooter className="flex flex-col">
                    <Button type="submit" variant={"outline"} className="mt-4 mx-2 w-full">Create Task</Button>
                    <Button type="submit" variant={"outline"} className="mt-4 w-full" onClick={() => show_task(false)}>Cancel</Button>
                </CardFooter>
            </form>
        </Form>
    )
}

const GenerateTasksForm = () => {
    const [input, setInput] = useState("")
    const [selectedProject, setSelectedProject] = useState<string | undefined>()
    const [selectedLabel, setSelectedLabel] = useState<string | undefined>()
    const create_todo_mutation = useMutation(api.operations.create_task)
    const toast = useToast()

    const projects = useQuery(api.operations.get_projects) ?? []
    const labels = useQuery(api.operations.get_labels) ?? []

    const defaultProjectId = "k970gw5bk0qepnvkt0r446q5897ergwp" as string
    const defaultLabelId = "k57185c3g3q4a087z7276ypar57esfd8" as string

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        const projectId = selectedProject || defaultProjectId
        const labelId = selectedLabel || defaultLabelId
        
        const tasks = await generate_tasks(input)

        if (tasks.length === 0) {
            toast.toast({ title: "No tasks generated", duration: 3000 })
            return
        }

        tasks.forEach(task => {
            create_todo_mutation({
                task_name: task,
                description: "Generated task",
                priority: 1,
                due_date: moment().valueOf(),
                project_id: projectId as Id<"projects">,
                label_id: labelId as Id<"labels">,
            })
        })

        toast.toast({ title: `Created ${tasks.length} tasks`, duration: 3000 })
        setInput("")
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-2 border p-4 my-4 rounded-md bg-muted/20 shadow-sm">
            <label className="block text-sm font-medium text-neutral-800">Prompt</label>
            <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., Generate 5 tasks for the afternoon"
                className="w-full px-3 py-2 border rounded-lg text-neutral-900"
                required
            />
            
            <div className="mt-4">
                <label className="block text-sm font-medium text-neutral-800">Select Project</label>
                <Select onValueChange={setSelectedProject} defaultValue={selectedProject}>
                    <SelectTrigger className="w-full px-3 py-2 border rounded-lg text-neutral-900">
                        <SelectValue placeholder="Select Project" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#edd8b3] rounded-lg shadow-lg">
                        {projects.map((project) => (
                            <SelectItem key={project._id} value={project._id} className="bg-[#edd8b3] text-neutral-900">
                                {project.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="mt-4">
                <label className="block text-sm font-medium text-neutral-800">Select Label</label>
                <Select onValueChange={setSelectedLabel} defaultValue={selectedLabel}>
                    <SelectTrigger className="w-full px-3 py-2 border rounded-lg text-neutral-900">
                        <SelectValue placeholder="Select Label" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#edd8b3] rounded-lg shadow-lg">
                        {labels.map((label) => (
                            <SelectItem key={label._id} value={label._id} className="bg-[#edd8b3] text-neutral-900">
                                {label.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <Button type="submit" variant={"outline"} className="mt-4">
                Generate Tasks
            </Button>
        </form>
    )
}

const TaskForm = ({ on_click }: any) => {
    return (
        <div>
            <GenerateTasksForm />
            <InputForm show_task={on_click}/>
        </div>
    )
}

export default TaskForm
