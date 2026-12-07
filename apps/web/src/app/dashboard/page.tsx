import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("pm_session");
  if (!session) redirect("/login");
  const api = await fetch(
    `${process.env.API_BASE_URL ?? "http://localhost:3001"}/api/v1/auth/me`,
    { headers: { Cookie: `pm_session=${session.value}` }, cache: "no-store" },
  ).catch(() => null);
  if (!api?.ok) redirect("/login");
  const { user } = (await api.json()) as {
    user: { displayName: string; role: string };
  };
  return (
    <main className="dashboard">
      <header>
        <div>
          <p className="eyebrow">COMMUNE DE TATAOUINE</p>
          <h1>Tableau de bord</h1>
        </div>
        <div className="user">
          <span>
            {user.displayName}
            <small>{user.role}</small>
          </span>
          <form action="/api/auth/logout" method="post">
            <button className="secondary">Déconnexion</button>
          </form>
        </div>
      </header>
      <section className="welcome">
        <span className="welcome-icon">✦</span>
        <div>
          <p className="eyebrow">ESPACE DE PILOTAGE</p>
          <h2>Bienvenue, {user.displayName}</h2>
          <p className="muted">
            Votre tableau de bord de suivi des projets est prêt.
          </p>
        </div>
      </section>
      <section className="empty">
        <div className="empty-icon">▤</div>
        <h2>Les indicateurs apparaîtront ici</h2>
        <p>
          Le socle technique est en place. Les fonctionnalités de suivi seront
          ajoutées dans les prochaines phases.
        </p>
      </section>
    </main>
  );
}
