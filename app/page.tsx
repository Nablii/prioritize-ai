import { sign_in_action } from "@/actions/auth-action"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, Zap, CalendarCheck, Smartphone, Users, ShieldCheck } from "lucide-react"
import { JSX } from "react"

const INTRODUCTION =
    "Take control of your day with intelligent automation. Our AI-powered task manager helps you prioritize, adapt to changes, and boost your productivity. Whether you're juggling deadlines or planning projects, Prioritize AI gives you real-time insights, smart recommendations, and adaptive workflows."

const Home = (): JSX.Element => (
    <div>
        <header className="flex justify-between items-center px-10 py-6 shadow-md bg-[#F3DFBA] sticky top-0 z-40">
            <h1 className="text-3xl font-bold tracking-tight">Prioritize AI</h1>
            <form action={sign_in_action}>
                <Button className="px-6 py-3 cursor-pointer">Sign In</Button>
            </form>
        </header>

        <section className="flex flex-col items-center px-6 py-16">
            <div className="max-w-4xl text-center space-y-6">
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                    Supercharge Your Productivity with Smart Task Management
                </h2>
                <p className="text-lg text-muted-foreground">{INTRODUCTION}</p>
                <form action={sign_in_action}>
                    <Button className="mt-6 px-8 py-4 text-lg cursor-pointer">Get Started</Button>
                </form>
            </div>
        </section>

        <section className="px-6 py-20 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    {
                        title: "AI-Powered Suggestions",
                        desc: "Fully integrated and locally hosted AI model.",
                        icon: <Brain className="w-8 h-8 " />,
                    },

                    {
                        title: "Smart Suggestions",
                        desc: "Receive real-time recommendations tailored to your workflow.",
                        icon: <Zap className="w-8 h-8 text-yellow-500" />,
                    },
                    
                    {
                        title: "Add Your Own Dates",
                        desc: "Keep track of your tasks with dates.",
                        icon: <CalendarCheck className="w-8 h-8 text-green-600" />,
                    },
                    
                    {
                        title: "Cross-Platform User Interface",
                        desc: "Access your tasks anywhere, anytime on any device.",
                        icon: <Smartphone className="w-8 h-8 text-purple-500" />,
                    },

                    {
                        title: "Add Your Details To Your Tasks",
                        desc: "Use projects to organize your tasks and labels to handle comments.",
                        icon: <Users className="w-8 h-8 text-pink-500" />,
                    },

                    {
                        title: "Secure & Private",
                        desc: "Your data is encrypted and protected with enterprise-grade security. We don't log any sensitive data or information.",
                        icon: <ShieldCheck className="w-8 h-8 text-gray-600" />,
                    },

                ].map(({ title, desc, icon }) => (
                    <Card key={title} className="p-6 space-y-4 text-center">
                        <div className="flex justify-center">{icon}</div>
                        <h3 className="text-xl font-semibold">{title}</h3>
                        <p className="text-sm text-muted-foreground">{desc}</p>
                    </Card>
                ))}
            </div>
        </section>

        <section className="px-6 py-20 max-w-4xl mx-auto mb-1">
            <h2 className="text-3xl font-bold text-center mb-10">FAQs</h2>
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold">Is this tool free?</h4>
                    <p className="text-muted-foreground text-sm">This tool is totally free, you will pay nothing for our services.</p>
                </div>
                <div>
                    <h4 className="font-semibold">Is my data secure?</h4>
                    <p className="text-muted-foreground text-sm">Absolutely. We use encryption and secure cloud storage protocols. We also do not save your data, except for your e-mail and the name associated with it.</p>
                </div>
                <div>
                    <h4 className="font-semibold">Can I use it with a team?</h4>
                    <p className="text-muted-foreground text-sm">Practically yes, you can use it for team management but we currently do not support multiple accounts.</p>
                </div>
            </div>
        </section>

        <footer className="border-t py-10 text-center px-6">
            <p>© 2025 Prioritize AI. All rights reserved.</p>
            <p className="mt-2 text-sm text-muted-foreground">
                Contact us: <a href="mailto:support@prioritize-ai.tn" className="underline">support@prioritize-ai.tn</a>
            </p>
        </footer>
    </div>
)

export default Home