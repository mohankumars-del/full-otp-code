// Used to validate the current user authentication session
// Language: TypeScript

import { NextResponse } from "next/server";

import prisma from "@/app/lib/prisma";

export async function GET(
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

    if (!sessionId) {
      return NextResponse.json(
        {
          authenticated: false,
          message: "No active session",
        },
        { status: 401 }
      );
    }

    const session =
      await prisma.session.findUnique({
        where: {
          id: sessionId,
        },
        include: {
          user: true,
        },
      });

    if (!session) {
      return NextResponse.json(
        {
          authenticated: false,
          message: "Invalid session",
        },
        { status: 401 }
      );
    }

    if (
      session.expiresAt.getTime() <=
      Date.now()
    ) {
      await prisma.session.delete({
        where: {
          id: session.id,
        },
      });

      return NextResponse.json(
        {
          authenticated: false,
          message: "Session expired",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: session.user.id,
        username: session.user.username,
        email: session.user.email,
        mobile: session.user.mobile,
      },
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    console.error(
      "Check session error:",
      error
    );

    return NextResponse.json(
      {
        authenticated: false,
        message:
          "Failed to check session",
      },
      { status: 500 }
    );
  }
}
