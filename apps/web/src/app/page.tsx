import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = (await cookies()).get("pm_session");
  redirect(session ? "/dashboard" : "/login");
}
