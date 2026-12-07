import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const locale = form.get("locale") === "ar" ? "ar" : "fr";
  const response = NextResponse.redirect(
    new URL(request.headers.get("referer") ?? "/login", request.url),
  );
  response.cookies.set("pm_locale", locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}
