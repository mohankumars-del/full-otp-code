// Used to verify OTPs for email or mobile authentication
// Language: TypeScript

import { NextResponse } from "next/server";
import {
  verifyOTP,
} from "@/app/lib/otpStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const identifier = String(
      body.identifier || ""
    ).trim();

    const otp = String(
      body.otp || ""
    ).trim();

    if (!identifier || !otp) {
      return NextResponse.json(
        {
          message:
            "Email/mobile and OTP are required",
        },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        {
          message:
            "OTP must be a 6-digit number",
        },
        { status: 400 }
      );
    }

    const verified = verifyOTP(
      identifier,
      otp
    );

    if (!verified) {
      return NextResponse.json(
        {
          message:
            "Invalid or expired OTP",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error(
      "Verify OTP error:",
      error
    );

    return NextResponse.json(
      {
        message: "Failed to verify OTP",
      },
      { status: 500 }
    );
  }
}
