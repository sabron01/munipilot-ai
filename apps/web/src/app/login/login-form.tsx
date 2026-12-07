"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm({ locale }: { locale: "fr" | "ar" }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();
  async function submit(form: FormData) {
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/sessions", {
        method: "POST",
        body: JSON.stringify({
          username: form.get("username"),
          password: form.get("password"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        setError(
          locale === "ar"
            ? "اسم المستخدم أو كلمة المرور غير صحيحة."
            : "Identifiant ou mot de passe incorrect.",
        );
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(
        locale === "ar"
          ? "الخدمة غير متاحة. حاول مرة أخرى."
          : "Le service est indisponible. Réessayez.",
      );
    } finally {
      setPending(false);
    }
  }
  const text =
    locale === "ar"
      ? {
          commune: "بلدية تطاوين",
          title: "متابعة الاستثمارات",
          intro: "سجّل الدخول إلى مساحة القيادة الخاصة بك.",
          username: "اسم المستخدم",
          password: "كلمة المرور",
          pending: "جارٍ تسجيل الدخول…",
          submit: "تسجيل الدخول",
          language: "اللغة",
        }
      : {
          commune: "COMMUNE DE TATAOUINE",
          title: "Suivi des investissements",
          intro: "Connectez-vous à votre espace de pilotage.",
          username: "Identifiant",
          password: "Mot de passe",
          pending: "Connexion…",
          submit: "Se connecter",
          language: "Langue",
        };
  return (
    <section className="card">
      <div className="brand-mark">T</div>
      <p className="eyebrow">{text.commune}</p>
      <h1>{text.title}</h1>
      <p className="muted">{text.intro}</p>
      <form action={submit}>
        <label htmlFor="username">{text.username}</label>
        <input id="username" name="username" autoComplete="username" required />
        <label htmlFor="password">{text.password}</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button disabled={pending}>
          {pending ? text.pending : text.submit}
        </button>
      </form>
      <LanguagePicker locale={locale} label={text.language} />
    </section>
  );
}

function LanguagePicker({
  locale,
  label,
}: {
  locale: "fr" | "ar";
  label: string;
}) {
  return (
    <form action="/api/locale" method="post" className="language">
      <label htmlFor="locale">{label}</label>
      <select
        id="locale"
        name="locale"
        defaultValue={locale}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="fr">Français</option>
        <option value="ar">العربية</option>
      </select>
    </form>
  );
}
