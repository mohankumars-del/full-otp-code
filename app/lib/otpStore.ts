type OTPData = {
  otp: string;
  expiresAt: number;
  resendAvailableAt: number;
};

const otpStore = new Map<string, OTPData>();

export function saveOTP(mobile: string, otp: string) {
  const now = Date.now();

  const expiresAt = now + 5 * 60 * 1000;
  const resendAvailableAt = now + 60 * 1000;

  otpStore.set(mobile, {
    otp,
    expiresAt,
    resendAvailableAt,
  });
}

export function canRequestOTP(mobile: string) {
  const data = otpStore.get(mobile);

  if (!data) {
    return true;
  }

  return Date.now() >= data.resendAvailableAt;
}

export function getOTP(mobile: string) {
  const data = otpStore.get(mobile);

  if (!data) {
    return null;
  }

  if (Date.now() > data.expiresAt) {
    otpStore.delete(mobile);
    return null;
  }

  return data.otp;
}

export function deleteOTP(mobile: string) {
  otpStore.delete(mobile);
}
const verifiedIdentifiers = new Set<string>();

export function markVerified(identifier: string) {
  verifiedIdentifiers.add(identifier);
}

export function isVerified(identifier: string) {
  return verifiedIdentifiers.has(identifier);
}

export function removeVerified(identifier: string) {
  verifiedIdentifiers.delete(identifier);
}
