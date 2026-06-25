import { Suspense, use } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardClient from "./dashboard-client";

type SessionWithRole = {
  readonly user?: {
    readonly role?: string | null;
  };
};

function hasAdminRole(session: unknown): session is SessionWithRole {
  return (
    typeof session === "object" &&
    session !== null &&
    "user" in session &&
    typeof session.user === "object" &&
    session.user !== null &&
    "role" in session.user &&
    session.user.role === "admin"
  );
}

async function DashboardContent(): Promise<React.JSX.Element> {
  const requestHeaders = use(headers());
  const session = use(auth.api.getSession({ headers: requestHeaders }));

  if (!hasAdminRole(session)) {
    redirect("/");
  }

  return <DashboardClient />;
}

export default function DashboardPage(): React.JSX.Element {
  return (
    <Suspense fallback={null}>
      <DashboardContent />
    </Suspense>
  );
}
