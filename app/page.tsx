import { Pill } from "lucide-react";

import { LoginButton } from "@/components/login-button";
import { LogoutButton } from "@/components/logout-button";
import { isAuth0Configured } from "@/lib/auth0-config";

const Home = async () => {
  const authReady = isAuth0Configured();
  const session = authReady
    ? await (await import("@/lib/auth0")).auth0.getSession()
    : null;
  const user = session?.user;

  return (
    <main className="flex min-h-full flex-1 items-center justify-center px-6 py-16">
      <section className="flex w-full max-w-lg flex-col gap-6 rounded-2xl border bg-card p-8 text-card-foreground shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Pill className="size-5" />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Pharmacy</h1>
            <p className="text-sm text-muted-foreground">
              Next.js app with shadcn/ui, MongoDB, Auth0, and S3.
            </p>
          </div>
        </div>

        {authReady ? (
          user ? (
            <div className="flex flex-col gap-3">
              <p className="text-sm">
                Signed in as {user.name ?? user.email ?? "your account"}.
              </p>
              <LogoutButton />
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                Sign in with Auth0 to continue.
              </p>
              <LoginButton />
            </div>
          )
        ) : (
          <p className="text-sm text-muted-foreground">
            Copy `.env.example` to `.env.local` and add your Auth0, MongoDB, and
            S3 values before using those services.
          </p>
        )}
      </section>
    </main>
  );
};

export default Home;
