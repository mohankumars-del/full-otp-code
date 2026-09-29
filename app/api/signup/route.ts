import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/app/lib/prisma";
import { isVerified, removeVerified } from "@/app/lib/otpStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const username = body.username;
    const identifier = body.identifier;
    const password = body.password;

    // Check required fields
    if (!username || !identifier || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Username, email/mobile, and password are required",
        },
        { status: 400 }
      );
    }

    // Check minimum password length
    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 8 characters long",
        },
        { status: 400 }
      );
    }

    // Check OTP verification
    if (!isVerified(identifier)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please verify your email or mobile number with OTP first",
        },
        { status: 401 }
      );
    }

    // Check whether username already exists
    const existingUsername = await prisma.user.findUnique({
      where: {
        username: username,
      },
    });

    if (existingUsername) {
      return NextResponse.json(
        {
          success: false,
          message: "Username already exists",
        },
        { status: 409 }
      );
    }

    // Check whether identifier is an email or mobile number
    const isEmail = identifier.includes("@");

    // Check whether email/mobile is already registered
    const existingUser = isEmail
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
          success: false,
          message: "Email or mobile number already registered",
        },
        { status: 409 }
      );
    }

    // Hash the password before storing it
    const passwordHash = await bcrypt.hash(password, 12);

    // Create customer account
    const user = isEmail
      ? await prisma.user.create({
          data: {
            username: username,
            email: identifier,
            passwordHash: passwordHash,
            role: "CUSTOMER",
          },
        })
      : await prisma.user.create({
          data: {
            username: username,
            mobile: identifier,
            passwordHash: passwordHash,
            role: "CUSTOMER",
          },
        });

    // Remove OTP verification status after successful signup
    removeVerified(identifier);

    return NextResponse.json({
      success: true,
      message: "Customer account created successfully",
      userId: user.id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while creating the account",
      },
      { status: 500 }
    );
  }
}
