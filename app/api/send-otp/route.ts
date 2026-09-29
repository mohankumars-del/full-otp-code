// Used to generate and temporarily store OTPs for email or mobile verification
// Language: TypeScript

import { NextResponse } from "next/server";
import {
  canRequestOTP,
  saveOTP,
} from "@/app/lib/otpStore";

function generateOTP(): string {
  return Math.floor(
    100000 + Math.random() * 900000
  ).toString();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const identifier = String(
      body.identifier || ""
    ).trim();

    if (!identifier) {
      return NextResponse.json(
        {
          message:
            "Email or mobile number is required",
        },
        { status: 400 }
      );
    }

    if (!canRequestOTP(identifier)) {
      return NextResponse.json(
        {
          message:
            "Please wait before requesting another OTP",
        },
        { status: 429 }
      );
    }

    const otp = generateOTP();

    saveOTP(identifier, otp);

    // Development only:
    // Replace this console output with an email/SMS
    // provider when deploying to production.
    console.log(
      `OTP for ${identifier}: ${otp}`
    );

    return NextResponse.json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error(
      "Send OTP error:",
      error
    );

    return NextResponse.json(
      {
        message: "Failed to send OTP",
      },
      { status: 500 }
    );
  }
}
