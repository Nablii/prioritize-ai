import { Provider } from "../provider"
import { auth } from "@/auth"
import { JSX } from "react"

const ManagerLayout = async({ children }: Readonly<{children: React.ReactNode}>): Promise<JSX.Element> => <Provider session={await auth()}>{children}</Provider>

export default ManagerLayout