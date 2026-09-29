// Used to authenticate users and create secure login sessions
// Language: TypeScript

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import prisma from "@/app/lib/prisma";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const identifier = String(
      body.identifier || ""
    ).trim();

    const password = String(
      body.password || ""
    );

    if (!identifier || !password) {
      return NextResponse.json(
        {
          message:
            "Email/mobile and password are required",
        },
        { status: 400 }
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          {
            email: identifier,
          },
          {
            mobile: identifier,
          },
        ],
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          message:
            "Invalid email/mobile or password",
        },
        { status: 401 }
      );
    }

    const passwordMatches =
      await bcrypt.compare(
        password,
        user.passwordHash
      );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          message:
            "Invalid email/mobile or password",
        },
        { status: 401 }
      );
    }

    const expiresAt = new Date(
      Date.now() + SESSION_DURATION
    );

    const session =
      await prisma.session.create({
        data: {
          userId: user.id,
          expiresAt,
        },
      });

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        mobile: user.mobile,
      },
    });

    response.cookies.set(
      "auth_session",
      session.id,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production",
        sameSite: "lax",
        path: "/",
        expires: expiresAt,
      }
    );

    return response;
  } catch (error) {
    console.error(
      "Login error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to login",
      },
      { status: 500 }
    );
  }
}
