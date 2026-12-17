import { readFileSync } from "node:fs";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { NextResponse } from "next/server";
import { timingSafeEqual, createHmac } from "node:crypto";

function readFirebaseServiceAccount() {
  const secret = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON;
  const localPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!secret && !localPath) {
    throw new Error("Firebase Admin credentials are not configured.");
  }

  try {
    return JSON.parse(secret || readFileSync(localPath!, "utf8"));
  } catch {
    throw new Error("Unable to load Firebase Admin credentials.");
  }
}

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      { error: "Admin login is not configured." },
      { status: 503 }
    );
  }

  let password: unknown;

  try {
    const body = await request.json();
    password = body.password;
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  if (typeof password !== "string") {
    return NextResponse.json(
      { error: "Invalid password." },
      { status: 400 }
    );
  }

  const supplied = Buffer.from(password);
  const correct = Buffer.from(expected);

  const valid =
    supplied.length === correct.length &&
    timingSafeEqual(supplied, correct);

  if (!valid) {
    return NextResponse.json(
      { error: "Incorrect admin password." },
      { status: 401 }
    );
  }

  try {
    const app = getApps()[0] ?? initializeApp({
      credential: cert(
        readFirebaseServiceAccount()
      ),
      projectId: "fable-914e1",
    });

    const token = await getAuth(app).createCustomToken(
      "fable-admin",
      {
        fableAdmin: true,
        adminExpiresAt: Date.now() + 60 * 60 * 1000,
      }
    );

    const expires = Date.now() + 60 * 60 * 1000;

    const signature = createHmac("sha256", expected)
      .update(`fable-admin:${expires}`)
      .digest("hex");

    const response = NextResponse.json(
      { success: true, token },
      { headers: { "Cache-Control": "no-store" } }
    );

    response.cookies.set(
      "fable-admin",
      expected,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 3600,
      }
    );

    return response;
  } catch (error) {
    console.error("Admin authorisation failed:", error);
    return NextResponse.json(
      { error: "Unable to authorise admin access." },
      { status: 500 }
    );
  }
}
