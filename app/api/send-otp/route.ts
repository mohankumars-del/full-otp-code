import { NextResponse } from "next/server";
import { saveOTP, canRequestOTP } from "@/app/lib/otpStore";
import { randomInt } from "node:crypto";

export async function POST(request: Request) {
  const body = await request.json();

  const identifier = body.identifier;

  if (!identifier) {
    return NextResponse.json(
      {
        success: false,
        message: "Email or mobile number is required",
      },
      { status: 400 }
    );
  }

  if (!canRequestOTP(identifier)) {
    return NextResponse.json(
      {
        success: false,
        message: "Please wait 60 seconds before requesting another OTP",
      },
      { status: 429 }
    );
  }

  const otp = randomInt(0, 1000000)
    .toString()
    .padStart(6, "0");

  saveOTP(identifier, otp);

  console.log("OTP for", identifier, ":", otp);

  return NextResponse.json({
    success: true,
    message: "OTP generated successfully",
  });
}
