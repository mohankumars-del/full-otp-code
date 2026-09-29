// Used to create reusable user accounts after OTP verification
// Language: TypeScript

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import prisma from "@/app/lib/prisma";
import {
  isVerified,
  removeVerified,
} from "@/app/lib/otpStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const username = String(
      body.username || ""
    ).trim();

    const identifier = String(
      body.identifier || ""
    ).trim();

    const password = String(
      body.password || ""
    );

    if (!username || !identifier || !password) {
      return NextResponse.json(
        {
          message:
            "Username, email/mobile, and password are required",
        },
        { status: 400 }
      );
    }

    if (password.length < 8) {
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
            "Please verify OTP before creating the account",
        },
        { status: 400 }
      );
    }

    const existingUsername =
      await prisma.user.findUnique({
        where: {
          username,
        },
      });

    if (existingUsername) {
      return NextResponse.json(
        {
          message:
            "Username is already registered",
        },
        { status: 409 }
      );
    }

    const isEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        identifier
      );

    const isMobile =
      /^\+?[0-9]{10,15}$/.test(
        identifier
      );

    if (!isEmail && !isMobile) {
      return NextResponse.json(
        {
          message:
            "Please enter a valid email or mobile number",
        },
        { status: 400 }
      );
    }

    const existingUser =
      isEmail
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

    if (existingUser) {
      return NextResponse.json(
        {
          message:
            "Email or mobile number is already registered",
        },
        { status: 409 }
      );
    }

    const passwordHash =
      await bcrypt.hash(password, 12);

    const user =
      await prisma.user.create({
        data: {
          username,
          email: isEmail
            ? identifier
            : null,
          mobile: isMobile
            ? identifier
            : null,
          passwordHash,
        },
      });

    removeVerified(identifier);

    return NextResponse.json(
      {
        message:
          "Account created successfully",
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          mobile: user.mobile,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Signup error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to create account",
      },
      { status: 500 }
    );
  }
}
