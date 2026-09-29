// Used to securely log a customer out of their ServiceBook account

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/app/lib/prisma";

export async function POST() {
  try {
    const cookieStore = await cookies();

    const sessionCookie = cookieStore.get("servicebook_session");

    if (sessionCookie) {
      await prisma.session.deleteMany({
        where: {
          id: sessionCookie.value,
        },
      });
    }

    const response = NextResponse.json({
      success: true,
      message: "Logout successful",
    });

    response.cookies.delete("servicebook_session");

    return response;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not log out",
      },
      { status: 500 }
    );
  }
}
