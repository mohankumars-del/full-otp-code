// Used to securely log out the current user
// Language: TypeScript

import { NextResponse } from "next/server";

import prisma from "@/app/lib/prisma";

export async function POST(
  request: Request
) {
  try {
    const cookieHeader =
      request.headers.get("cookie") || "";

    const sessionMatch =
      cookieHeader.match(
        /(?:^|;\s*)auth_session=([^;]+)/
      );

    const sessionId =
      sessionMatch?.[1];

    if (sessionId) {
      await prisma.session.deleteMany({
        where: {
          id: sessionId,
        },
      });
    }

    const response = NextResponse.json({
      message: "Logout successful",
    });

    response.cookies.set(
      "auth_session",
      "",
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production",
        sameSite: "lax",
        path: "/",
        expires: new Date(0),
      }
    );

    return response;
  } catch (error) {
    console.error(
      "Logout error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to logout",
      },
      { status: 500 }
    );
  }
}
