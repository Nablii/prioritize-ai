"use client"

import { useSession } from "next-auth/react"
import Image from "next/image"
import React from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "../ui/dropdown-menu"
import { Button } from "../ui/button"
import { sign_out_action } from "@/actions/auth-action"

export default function UserProfile() {
  const { data: session } = useSession()

  const imageUrl = session?.user?.image
  const email = session?.user?.email

  if (!session) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          className="flex items-center gap-2 p-2 w-full"
        >
          {imageUrl && (
            <Image
              src={imageUrl}
              width={32}
              height={32}
              alt="Profile Picture"
              className="rounded-full object-cover"
            />
          )}
          <span className="truncate text-sm font-medium">{email ?? "User"}</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56 mt-2">
        <DropdownMenuItem asChild>
          <form action={sign_out_action} className="w-full">
            <Button
              type="submit"
              variant="ghost"
              className="w-full py-2 text-center"
            >
              Sign Out
            </Button>
          </form>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
