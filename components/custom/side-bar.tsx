"use client"

import Link from "next/link"

import { primary_navigation_items } from "@/utils"
import UserProfile from "./user-profile"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Hash } from "lucide-react"

import { JSX, useState } from "react"

const SideBar = (): JSX.Element => {
    const path_name: string = usePathname()

    const [nav_items, _] = useState<{ id: string, name: string, link: string, icon: JSX.Element }[]>([...primary_navigation_items])

    return (
        <div className="hidden border-r bg-muted/40 md:block">
            <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex justify-between h-14 items-center border-b p-1 lg:h-[60px] lg:px-2 bg-[#edd8b3]">
                    <UserProfile />
                </div>
                <nav className="grid items-start px-1 text-sm font-medium lg:px-4">
                    {nav_items.map(({ name, icon, link, id }, index) => (
                        <div key={index}>
                            {
                                id && (
                                    <div
                                        className={cn(
                                            "flex items-center mt-6 mb-2",
                                            id === "filters" && "my-0"
                                        )}
                                    >
                                    </div>
                                )}
                            <div className={cn("flex items-center lg:w-full")}>
                                <div
                                    className={cn(
                                        "flex items-center text-left lg:gap-3 rounded-lg py-2 transition-all hover:text-primary justify-between w-full",
                                        path_name === link
                                            ? "active rounded-lg bg-primary/10 text-primary transition-all hover:text-primary"
                                            : "text-foreground "
                                    )}
                                >
                                    <Link
                                        key={index}
                                        href={link}
                                        className={cn(
                                            "flex items-center text-left gap-3 rounded-lg transition-all hover:text-primary w-full"
                                        )}
                                    >
                                        <div className="flex gap-4 items-center w-full">
                                            <div className="flex gap-2 items-center">
                                                <p className="flex text-base text-left">
                                                    {icon || <Hash />}
                                                </p>
                                                <p>{name}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    )
}

export default SideBar
