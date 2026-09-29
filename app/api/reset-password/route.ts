// Used to reset user passwords after successful OTP verification
// Language: TypeScript

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import prisma from "@/app/lib/prisma";
import {
  isVerified,
  removeVerified,
} from "@/app/lib/otpStore";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const identifier = String(
      body.identifier || ""
    ).trim();

    const newPassword = String(
      body.newPassword || ""
    );

    if (!identifier || !newPassword) {
      return NextResponse.json(
        {
          message:
            "Email/mobile and new password are required",
        },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          message:
            "Password must be at least 8 characters long",
        },
        { status: 400 }
      );
    }

    const otpVerified = isVerified(
      identifier
    );

    if (!otpVerified) {
      return NextResponse.json(
        {
          message:
            "Please verify OTP before resetting the password",
        },
        { status: 400 }
      );
    }

    const isEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        identifier
      );

    const user =
      await prisma.user.findFirst({
        where: isEmail
          ? {
              email: identifier,
            }
          : {
              mobile: identifier,
            },
      });

    if (!user) {
      return NextResponse.json(
        {
          message:
            "No account found with this email or mobile number",
        },
        { status: 404 }
      );
    }

    const passwordHash =
      await bcrypt.hash(
        newPassword,
        12
      );

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        passwordHash,
      },
    });

    // Invalidate existing sessions after
    // a successful password reset.
    await prisma.session.deleteMany({
      where: {
        userId: user.id,
      },
    });

    removeVerified(identifier);

    return NextResponse.json({
      message:
        "Password reset successfully",
    });
  } catch (error) {
    console.error(
      "Reset password error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to reset password",
      },
      { status: 500 }
    );
  }
}
