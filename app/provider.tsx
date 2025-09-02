// ------------------------------------------------ //
//                                                  //
//     NOTE: Brought from Convex Documentation      //
//                                                  //
// ------------------------------------------------ //

"use client"

import { ConvexProviderWithAuth, ConvexReactClient } from "convex/react"
import { ReactNode, useMemo } from "react"
import { Session } from "next-auth"
import { SessionProvider, useSession } from "next-auth/react"

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

const convex_token_from_session = (session: Session | null): string | null => (session as { convex_token?: string })?.convex_token ?? null

const useAuth = () => {
    const { data: session, update } = useSession()
    const convex_token = convex_token_from_session(session)

    return useMemo(
        () => ({
            isLoading: false,
            isAuthenticated: session !== null,
            fetchAccessToken: async ({
                forceRefreshToken,
            }: {
                forceRefreshToken: boolean
            }) => {
                if (forceRefreshToken) {
                    const session = await update()
                    return convex_token_from_session(session)
                }
                return convex_token
            },
        }),
        [JSON.stringify(session?.user)]
    )
}

export const Provider = ({ children, session }: { children: ReactNode, session: Session | null }) => <SessionProvider session={session}><ConvexProviderWithAuth client={convex} useAuth={useAuth}>{children}</ConvexProviderWithAuth></SessionProvider>