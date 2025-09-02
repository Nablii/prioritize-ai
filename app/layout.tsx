import type { Metadata } from "next"
import { Nunito, PT_Sans } from "next/font/google"
import { Toaster } from "@/components/custom/toaster"
import { JSX } from "react"
import "./globals.css"

export const metadata: Metadata = {
    title: "Prioritize Artificial Intelligence",
    description: "A task management tool with Artificial Intelligence support",
}

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>): JSX.Element => {
    return (
        <html>
            <body>
                <main className={`${Nunito({ variable: "--font-nunito", subsets: ["latin"] }).variable} ${PT_Sans({ variable: "--font-pt-sans", subsets: ["latin"], weight: ["400", "700"] }).variable} antialiased`}>
                    {children}
                    <Toaster />
                </main>
            </body>
        </html>
    )
}

export default RootLayout