import { NextResponse } from "next/server";

const DJANGO_URL = process.env.DJANGO_URL || "http://localhost:8000";

async function proxy(request, { params }) {
  const { path } = await params;
  const apiPath = `/api/${path.join("/")}`;
  const alvo = `${DJANGO_URL}${apiPath.endsWith("/") ? apiPath : apiPath + "/"}${request.nextUrl.search}`;

  const init = {
    method: request.method,
    headers: { "Content-Type": "application/json" },
  };

  const adminKey = request.headers.get("x-admin-key");
  if (adminKey) init.headers["X-Admin-Key"] = adminKey;

  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }

  try {
    const res = await fetch(alvo, init);
    const text = await res.text();
    return new NextResponse(text, {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return NextResponse.json(
      { detail: "Backend indisponível." },
      { status: 502 }
    );
  }
}

export const GET = proxy;
export const POST = proxy;
