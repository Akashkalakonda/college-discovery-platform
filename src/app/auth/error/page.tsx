import Link from "next/link"
import type { Metadata } from "next"

import { signInAction } from "@/server/auth/actions"
import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Authentication Error",
  description: "Something went wrong during sign in.",
}

const ERROR_MESSAGES: Record<string, string> = {
  OAuthSignin: "There was a problem starting the sign-in process with Google.",
  OAuthCallback:
    "There was a problem completing the authentication with Google.",
  OAuthCreateAccount:
    "We couldn't create an account with your Google profile.",
  OAuthAccountNotLinked:
    "This email address is already associated with a different sign-in method.",
  Callback: "Something went wrong during authentication.",
  AccessDenied: "You do not have permission to sign in.",
  Verification: "The sign-in link has expired or has already been used.",
}

type AuthErrorPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function AuthErrorPage({
  searchParams,
}: AuthErrorPageProps) {
  const { error } = await searchParams
  const message =
    (error && ERROR_MESSAGES[error]) ??
    "An unexpected error occurred during sign in. Please try again."

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <p className="text-muted-foreground text-sm font-medium">
        Authentication error
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Sign in failed</h1>
      <p className="text-muted-foreground max-w-sm text-sm">{message}</p>
      <div className="mt-1 flex gap-3">
        <form action={signInAction}>
          <button type="submit" className={buttonVariants({ size: "sm" })}>
            Try again
          </button>
        </form>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Go home
        </Link>
      </div>
    </main>
  )
}
