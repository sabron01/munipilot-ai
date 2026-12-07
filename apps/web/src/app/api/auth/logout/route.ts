import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const jar = request.headers.get("cookie") ?? "";
  await fetch(
    `${process.env.API_BASE_URL ?? "http://localhost:3001"}/api/v1/auth/sessions/current`,
    { method: "DELETE", headers: { Cookie: jar } },
  ).catch(() => undefined);
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.set("pm_session", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
