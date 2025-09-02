import MobileNav from "@/components/custom/mobile-nav"
import SideBar from "@/components/custom/side-bar"
import TodoList from "@/components/custom/list"
import { JSX } from "react"

const Home = (): JSX.Element => {
    return(
        <html>
            <body>
                <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
                <SideBar />
                    <div className="flex flex-col">
                        <MobileNav/>
                        <main className="flex flex-1 flex-col gap-4 p-4">
                            <TodoList/>
                        </main>
                    </div>
                </div>
            </body>
        </html>
    )
}

export default Home
