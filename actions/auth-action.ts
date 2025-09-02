"use server"

import { signIn, signOut } from "@/auth"

export const sign_in_action = async (): Promise<void> => await signIn("google", { redirectTo: "/manager" })
export const sign_out_action = async (): Promise<void> => await signOut({ redirectTo: "/" })
