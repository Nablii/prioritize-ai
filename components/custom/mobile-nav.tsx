import { Menu } from "lucide-react" 
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { primary_navigation_items } from "@/utils"
import UserProfile from "./user-profile"
import { JSX } from "react"

const MobileNav = ({
    nav_title = "",
    nav_link = "#",
}: {
    nav_title?: string
    nav_link?: string
}): JSX.Element => {
    return (
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="shrink-0 lg:hidden p-2">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>

                <SheetContent
                    side="left"
                    className="flex flex-col bg-[#edd8b3] shadow-lg p-4 z-50 max-w-xs"
                    style={{
                        display: "block", 
                        position: "absolute", 
                        top: "0", 
                        left: "0", 
                        right: "0", 
                        bottom: "0", 
                        maxHeight: "100vh", 
                    }}
                >
                    
                    <nav className="grid gap-2 text-lg font-medium">
                        <div className="mt-4"><UserProfile/></div>

                        {primary_navigation_items.map(({ name, icon, link }, index) => (
                            <Link
                                key={index}
                                href={link}
                                className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground mt-14"
                            >
                                {icon}
                                {name}
                            </Link>
                        ))}
                    </nav>
                </SheetContent>
            </Sheet>

            <div className="flex items-center md:justify-between w-full gap-1 md:gap-2 py-2">
                <div className="lg:flex-1">
                    <Link href={nav_link}>
                        <p className="text-sm font-semibold text-foreground/70 w-24">
                            {nav_title}
                        </p>
                    </Link>
                </div>
                <div className="place-content-center w-12 h-12 lg:w-16 lg:h-20"></div>
            </div>
        </header>
    )
}

export default MobileNav