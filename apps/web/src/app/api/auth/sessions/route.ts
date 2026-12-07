import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const upstream = await fetch(
    `${process.env.API_BASE_URL ?? "http://localhost:3001"}/api/v1/auth/sessions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-Host": new URL(request.url).host,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    },
  ).catch(() => null);
  if (!upstream)
    return NextResponse.json(
      { error: "Service indisponible" },
      { status: 503 },
    );
  const responseBody = await upstream.json().catch(() => ({}));
  const response = NextResponse.json(responseBody, { status: upstream.status });
  const cookie = upstream.headers.get("set-cookie");
  if (cookie) response.headers.set("set-cookie", cookie);
  return response;
}
