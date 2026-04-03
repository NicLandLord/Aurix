import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/sign-in", request.url), {
    status: 303,
  });
  return clearSessionCookie(response);
}
