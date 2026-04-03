import { NextResponse } from "next/server";
import { authenticateUser, setSessionCookie } from "@/lib/auth";

function redirectWithError(request: Request, path: string, error: string) {
  const url = new URL(path, request.url);
  url.searchParams.set("error", error);
  return NextResponse.redirect(url, { status: 303 });
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const result = await authenticateUser({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (result.error) {
    return redirectWithError(request, "/sign-in", result.error);
  }

  if (!result.user) {
    return redirectWithError(
      request,
      "/sign-in",
      "La session n’a pas pu être créée.",
    );
  }

  const response = NextResponse.redirect(new URL("/workspace", request.url), {
    status: 303,
  });
  return setSessionCookie(response, result.user);
}
