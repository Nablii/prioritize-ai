import { query, mutation, action } from "./_generated/server"
import { v } from "convex/values"
import { handle_user_id } from "../convex/auth"

export const create_project = mutation({
    args: {
        name: v.string(),
    },
    handler: async (ctx, { name }) => {
        try {
            const user = await handle_user_id(ctx)
            if (user) {
                const new_project_id = await ctx.db.insert("projects", {
                    userId: user,
                    name,
                })
                return new_project_id
            }

            return null
        } catch (err) {
            console.log("Failed project insertion")

            return null
        }
    },
})

export const create_label = mutation({
    args: {
        name: v.string(),
    },
    handler: async (ctx, { name }) => {
        try {
            const user = await handle_user_id(ctx)
            if (user) {
                const new_label_id = await ctx.db.insert("labels", {
                    userId: user,
                    name,
                })
                return new_label_id
            }

            return null
        } catch (err) {
            console.log("Failed label insertion")

            return null
        }
    },
})

export const get_labels = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                return await ctx.db.query("labels").filter((q) => q.eq(q.field("userId"), user)).collect()
            }
            return []
        }
    }
)

export const get_label_by_id = query({
    args: {
        label_id: v.id("labels"),
    },
    handler: async (ctx, { label_id }) => {
        const user = await handle_user_id(ctx)
        if (user) {
            const label = await ctx.db
                .query("labels")
                .filter((q) => q.eq(q.field("userId"), user))
                .filter((q) => q.eq(q.field("_id"), label_id))
                .collect()
            return label?.[0] || null
        }
        return null
    },
})

export const get_projects = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                return await ctx.db.query("projects").filter((q) => q.eq(q.field("userId"), user)).collect()
            }
            return []
        }
    }
)

export const get_project_by_id = query({
    args: {
        project_id: v.id("projects"),
    },
    handler: async (ctx, { project_id }) => {
        const user = await handle_user_id(ctx)
        if (user) {
            const project = await ctx.db
                .query("projects")
                .filter((q) => q.eq(q.field("_id"), project_id))
                .filter((q) => q.eq(q.field("userId"), user))
                .collect()
            return project?.[0] || null
        }
        return null
    },
})

export const get_tasks = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                return await ctx.db.query("tasks").filter((q) => q.eq(q.field("userId"), user)).collect()
            }
            return []
        }
    }
)

export const complete_tasks = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                return await ctx.db
                    .query("tasks")
                    .filter((q) => q.eq(q.field("userId"), user))
                    .filter((q) => q.eq(q.field("completed"), true))
                    .collect()
            }
            return []
        },
    })

export const incomplete_tasks = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                return await ctx.db
                    .query("tasks")
                    .filter((q) => q.eq(q.field("userId"), user))
                    .filter((q) => q.eq(q.field("completed"), false))
                    .collect()
            }
            return []
        },
    })

export const total_tasks = query(
    {
        args: {},
        handler: async (ctx) => {
            const user = await handle_user_id(ctx)
            if (user) {
                const tasks = await ctx.db
                    .query("tasks")
                    .filter((q) => q.eq(q.field("completed"), true))
                    .collect()
                return tasks.length || 0
            }
            return 0
        },
    })

export const check_todo = mutation({
    args: { id: v.id("tasks") },
    handler: async (connection, { id }) => {
        const new_id = await connection.db.patch(id, {
            completed: true
        })
        return new_id
    }
})

export const uncheck_todo = mutation({
    args: { id: v.id("tasks") },
    handler: async (connection, { id }) => {
        const new_id = await connection.db.patch(id, {
            completed: false
        })
        return new_id
    }
})

export const create_task = mutation({
    args: {
        task_name: v.string(),
        description: v.string(),
        priority: v.number(),
        due_date: v.number(),
        project_id: v.id("projects"),
        label_id: v.id("labels")
    },

    handler: async (
        context, { task_name, description, priority, due_date, project_id, label_id }
    ) => {
        try {
            const user = await handle_user_id(context)
            if (user) {
                const new_id = await context.db.insert("tasks", {
                    userId: user,
                    task_name: task_name,
                    description,
                    priority,
                    due_date: due_date,
                    project_id: project_id,
                    label_id: label_id,
                    completed: false
                })
                return new_id
            }
            return null
        }
        catch (error) {
            console.log("Failed task insertion")
            return ""
        }
    }
})

export const delete_task = mutation({
    args: {
        task_id: v.id("tasks"),
    },
    handler: async (ctx, { task_id }) => {
        try {
            const user = await handle_user_id(ctx)
            if (user) {
                const deleted_task_id = await ctx.db.delete(task_id)
                return deleted_task_id
            }

            return null
        } catch (err) {
            console.log("Failed deletion of a task")

            return null
        }
    },
})