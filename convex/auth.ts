import { Auth } from "convex/server"
import { Id } from "./_generated/dataModel"

async function get_viewer_id(ctx: { auth: Auth }) {
    const identity = await ctx.auth.getUserIdentity()

    if (identity === null) {
        return null
    }

    return identity.subject as Id<"users">
}

export async function handle_user_id(ctx: { auth: Auth }) {
    const viewer_id = await get_viewer_id(ctx)

    if (viewer_id === null) {
        console.error("User is not authenticated")
    }

    return viewer_id
}