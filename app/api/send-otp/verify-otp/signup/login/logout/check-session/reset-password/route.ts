// Used to securely reset a ServiceBook account password after OTP verification
// Language: TypeScript

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/app/lib/prisma";
import { isVerified, removeVerified } from "@/app/lib/otpStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const identifier = body.identifier;
    const newPassword = body.newPassword;

    if (!identifier || !newPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Email/mobile and new password are required",
        },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 8 characters long",
        },
        { status: 400 }
      );
    }

    if (!isVerified(identifier)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please verify your email or mobile number with OTP first",
        },
        { status: 401 }
      );
    }

    const isEmail = identifier.includes("@");

    const user = isEmail
      ? await prisma.user.findUnique({
          where: {
            email: identifier,
          },
        })
      : await prisma.user.findUnique({
          where: {
            mobile: identifier,
          },
        });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "No account found with this email/mobile number",
        },
        { status: 404 }
      );
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        passwordHash: passwordHash,
      },
    });

    removeVerified(identifier);

    return NextResponse.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while changing the password",
      },
      { status: 500 }
    );
  }
}
