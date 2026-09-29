// Used to log a ServiceBook user into their account and create a secure session
// Language: TypeScript

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const identifier = body.identifier;
    const password = body.password;

    // Check required fields
    if (!identifier || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email/mobile and password are required",
        },
        { status: 400 }
      );
    }

    // Check whether the identifier is an email or mobile number
    const isEmail = identifier.includes("@");

    // Find the user in the database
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

    // User not found
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email/mobile or password",
        },
        { status: 401 }
      );
    }

    // Compare entered password with the stored password hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );

    // Password is incorrect
    if (!passwordMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email/mobile or password",
        },
        { status: 401 }
      );
    }

    // Login successful - create a secure session
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const session = await prisma.session.create({
      data: {
        userId: user.id,
        expiresAt: expiresAt,
      },
    });

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });

    // Store the session ID securely in an HTTP-only cookie
    response.cookies.set("servicebook_session", session.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong during login",
      },
      { status: 500 }
    );
  }
}
