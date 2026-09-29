import { NextResponse } from "next/server";
import {
  getOTP,
  deleteOTP,
  markVerified,
} from "@/app/lib/otpStore";

export async function POST(request: Request) {
  const body = await request.json();

  const identifier = body.identifier;
  const otp = body.otp;

  if (!identifier || !otp) {
    return NextResponse.json(
      {
        success: false,
        message: "Email/mobile and OTP are required",
      },
      { status: 400 }
    );
  }

  const savedOTP = getOTP(identifier);

  if (!savedOTP) {
    return NextResponse.json(
      {
        success: false,
        message: "OTP not found or expired",
      },
      { status: 400 }
    );
  }

  if (otp !== savedOTP) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid OTP",
      },
      { status: 401 }
    );
  }

  deleteOTP(identifier);
  markVerified(identifier);

  return NextResponse.json({
    success: true,
    message: "Email/mobile verified successfully",
  });
}
