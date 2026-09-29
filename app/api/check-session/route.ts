// Used to check whether the customer's login session is valid

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const cookieStore = await cookies();

    const sessionCookie = cookieStore.get("servicebook_session");

    if (!sessionCookie) {
      return NextResponse.json(
        {
          success: false,
          message: "Not logged in",
        },
        { status: 401 }
      );
    }

    const session = await prisma.session.findUnique({
      where: {
        id: sessionCookie.value,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            mobile: true,
            role: true,
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid session",
        },
        { status: 401 }
      );
    }

    if (session.expiresAt <= new Date()) {
      const response = NextResponse.json(
        {
          success: false,
          message: "Session expired",
        },
        { status: 401 }
      );

      response.cookies.delete("servicebook_session");

      return response;
    }

    return NextResponse.json({
      success: true,
      message: "Session is valid",
      user: session.user,
      expiresAt: session.expiresAt,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not check session",
      },
      { status: 500 }
    );
  }
}
