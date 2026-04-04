import "server-only";

import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { findUserByEmail, findUserById, insertUser, type StoredUser } from "@/lib/auth-store";

const sessionCookieName = "aurix_session";
const sessionDurationMs = 1000 * 60 * 60 * 24 * 7;

type SessionPayload = {
  sub: string;
  email: string;
  name: string;
  exp: number;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  subscriptionTier: "starter" | "professional" | "enterprise";
};

type AuthResult =
  | {
      user: AuthUser;
      error?: never;
    }
  | {
      user?: never;
      error: string;
    };

function getAuthSecret() {
  return process.env.AURIX_AUTH_SECRET ?? "aurix-dev-secret-change-me";
}

function signValue(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, passwordHash: string) {
  const [salt, storedHash] = passwordHash.split(":");

  if (!salt || !storedHash) {
    return false;
  }

  const derivedHash = scryptSync(password, salt, 64).toString("hex");
  const left = Buffer.from(derivedHash, "hex");
  const right = Buffer.from(storedHash, "hex");

  if (left.length !== right.length) {
    return false;
  }

  return timingSafeEqual(left, right);
}

function encodeSession(user: AuthUser) {
  const payload: SessionPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    exp: Date.now() + sessionDurationMs,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = signValue(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

function decodeSession(token: string | undefined): SessionPayload | null {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = signValue(encodedPayload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expectedSignature);

  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function toAuthUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    subscriptionTier: user.subscriptionTier,
  };
}

function validateCredentials({
  name,
  email,
  password,
}: {
  name?: string;
  email: string;
  password: string;
}) {
  if (name !== undefined && name.trim().length < 2) {
    return "Le nom doit contenir au moins 2 caractères.";
  }

  if (!email.includes("@")) {
    return "Adresse e-mail invalide.";
  }

  if (password.length < 8) {
    return "Le mot de passe doit contenir au moins 8 caractères.";
  }

  return null;
}

export async function registerUser({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResult> {
  const normalizedEmail = normalizeEmail(email);
  const error = validateCredentials({
    name,
    email: normalizedEmail,
    password,
  });

  if (error) {
    return { error };
  }

  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    return { error: "Un compte existe déjà avec cette adresse e-mail." };
  }

  const user: StoredUser = {
    id: randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    role: "member",
    subscriptionTier: "starter",
    createdAt: new Date().toISOString(),
  };

  await insertUser(user);

  return { user: toAuthUser(user) };
}

export async function authenticateUser({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<AuthResult> {
  const normalizedEmail = normalizeEmail(email);
  const error = validateCredentials({
    email: normalizedEmail,
    password,
  });

  if (error) {
    return { error };
  }

  const user = await findUserByEmail(normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "Identifiants invalides." };
  }

  return { user: toAuthUser(user) };
}

export function setSessionCookie(response: NextResponse, user: AuthUser) {
  response.cookies.set(sessionCookieName, encodeSession(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionDurationMs / 1000,
  });

  return response;
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  const payload = decodeSession(token);

  if (!payload) {
    return null;
  }

  const user = await findUserById(payload.sub);

  if (!user) {
    return null;
  }

  return toAuthUser(user);
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in?error=Connectez-vous pour accéder au workspace.");
  }

  return user;
}
