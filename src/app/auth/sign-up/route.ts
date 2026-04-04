import { NextResponse } from "next/server";
import { registerUser, setSessionCookie } from "@/lib/auth";

function redirectWithError(request: Request, path: string, error: string) {
  const url = new URL(path, request.url);
  url.searchParams.set("error", error);
  return NextResponse.redirect(url, { status: 303 });
}

export async function POST(request: Request) {
  const formData = await request.formData();

  let result;

  try {
    result = await registerUser({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });
  } catch (error) {
    return redirectWithError(
      request,
      "/sign-up",
      error instanceof Error
        ? error.message
        : "Le compte n’a pas pu être créé sur ce déploiement.",
    );
  }

  if (result.error) {
    return redirectWithError(request, "/sign-up", result.error);
  }

  if (!result.user) {
    return redirectWithError(
      request,
      "/sign-up",
      "Le compte n’a pas pu être créé.",
    );
  }

  const response = NextResponse.redirect(new URL("/workspace", request.url), {
    status: 303,
  });
  return setSessionCookie(response, result.user);
}
