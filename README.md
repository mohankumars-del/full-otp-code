# Reusable OTP Authentication System

<!-- Used to document the reusable OTP authentication project -->
<!-- Language: Markdown -->

A reusable authentication system built with Next.js, TypeScript, PostgreSQL, Prisma, and bcrypt.

## Features

- Signup using email or mobile number
- OTP verification
- Password-based login
- Login using email or mobile number
- Secure database sessions
- HTTP-only session cookie
- Logout
- Session validation
- Forgot password
- OTP-based password reset
- Password hashing using bcrypt
- PostgreSQL database support
- Prisma ORM

## Authentication Flow

### Signup

1. User enters username.
2. User enters email or mobile number.
3. OTP is sent.
4. User verifies OTP.
5. User creates a password.
6. Account is stored in the database.

### Login

1. User enters email or mobile number.
2. User enters password.
3. Credentials are verified.
4. A secure session is created.
5. Session ID is stored in an HTTP-only cookie.

### Forgot Password

1. User enters email or mobile number.
2. OTP is sent.
3. User verifies OTP.
4. User enters a new password.
5. Password is updated securely.

## Project Structure

```text
app/
├── api/
│   ├── send-otp/
│   ├── verify-otp/
│   ├── signup/
│   ├── login/
│   ├── logout/
│   ├── check-session/
│   └── reset-password/
│
├── auth/
│   ├── Login.tsx
│   ├── Signup.tsx
│   └── ForgotPassword.tsx
│
├── lib/
│   ├── otpStore.ts
│   └── prisma.ts
│
├── globals.css
├── layout.tsx
└── page.tsx

prisma/
└── schema.prisma
