import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  const jar = await cookies();
  if (jar.has("pm_session")) redirect("/dashboard");
  return (
    <main className="login-shell">
      <LoginForm locale={jar.get("pm_locale")?.value === "ar" ? "ar" : "fr"} />
    </main>
  );
}
