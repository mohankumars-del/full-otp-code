// Used to temporarily store OTPs and OTP verification status
// Language: TypeScript

type OTPRecord = {
  otp: string;
  expiresAt: number;
  verified: boolean;
  lastSentAt: number;
};

const otpStore = new Map<string, OTPRecord>();

const OTP_EXPIRY_TIME = 5 * 60 * 1000;
const OTP_RESEND_DELAY = 60 * 1000;

export function canRequestOTP(identifier: string): boolean {
  const record = otpStore.get(identifier);

  if (!record) {
    return true;
  }

  return Date.now() - record.lastSentAt >= OTP_RESEND_DELAY;
}

export function saveOTP(
  identifier: string,
  otp: string
): void {
  otpStore.set(identifier, {
    otp,
    expiresAt: Date.now() + OTP_EXPIRY_TIME,
    verified: false,
    lastSentAt: Date.now(),
  });
}

export function verifyOTP(
  identifier: string,
  otp: string
): boolean {
  const record = otpStore.get(identifier);

  if (!record) {
    return false;
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(identifier);
    return false;
  }

  if (record.otp !== otp) {
    return false;
  }

  record.verified = true;

  otpStore.set(identifier, record);

  return true;
}

export function isVerified(
  identifier: string
): boolean {
  const record = otpStore.get(identifier);

  if (!record) {
    return false;
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(identifier);
    return false;
  }

  return record.verified;
}

export function removeVerified(
  identifier: string
): void {
  otpStore.delete(identifier);
}
