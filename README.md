Reusable OTP Authentication System

A learning-focused authentication project built using Next.js, TypeScript, PostgreSQL, Prisma ORM and bcrypt.

This project demonstrates an authentication flow with email/mobile identifiers, OTP verification, password-based login, database-backed sessions and password recovery.

Project status: Development prototype. Not production-ready.

Features

- User registration with username and email/mobile identifier
- Six-digit OTP verification
- Password-based login
- Login using email or mobile number
- Password hashing using bcrypt
- PostgreSQL database integration
- Prisma ORM
- Database-backed login sessions
- HTTP-only session cookie
- Session validation
- Logout
- OTP-based password recovery

Technology Stack

- Next.js
- React
- TypeScript
- PostgreSQL
- Prisma ORM
- bcryptjs
- Node.js

Authentication Flow

Signup

1. User enters a username and email/mobile identifier.
2. The application generates an OTP.
3. The user verifies the OTP.
4. The user creates a password.
5. The password is hashed.
6. The account is saved in PostgreSQL.

Login

1. User enters email/mobile and password.
2. The application checks the credentials.
3. A database session is created.
4. The session ID is stored in an HTTP-only cookie.
5. The session expires after seven days.

Forgot Password

1. User enters an email/mobile identifier.
2. An OTP is generated.
3. The user verifies the OTP.
4. The user enters a new password.
5. The new password is hashed and saved.
6. Existing sessions for that account are invalidated.

Project Structure

app/
├── api/
│   ├── send-otp/
│   ├── verify-otp/
│   ├── signup/
│   ├── login/
│   ├── logout/
│   ├── check-session/
│   └── reset-password/
├── auth/
│   ├── Login.tsx
│   ├── Signup.tsx
│   └── ForgotPassword.tsx
├── lib/
│   ├── otpStore.ts
│   └── prisma.ts
├── globals.css
├── layout.tsx
└── page.tsx

prisma/
└── schema.prisma

prisma7.config.ts
package.json
.env.example
.gitignore
LICENSE
README.md

Installation

Requirements

- Node.js 20.9 or later
- npm
- PostgreSQL database

1. Clone the repository

git clone https://github.com/mohankumars-del/full-otp-code.git
cd full-otp-code

2. Install dependencies

npm install

3. Configure environment variables

Copy ".env.example" to ".env".

Add your PostgreSQL connection string:

DATABASE_URL="your_postgresql_connection_string"

Never commit your real ".env" file or database credentials.

4. Generate the Prisma client

npm run prisma:generate

5. Synchronize the database schema

npm run prisma:push

6. Start the development server

npm run dev

Open "http://localhost:3000" in your browser.

Current Implementation Limitations

This repository is a development prototype. Please review these limitations before using it in a real application:

- OTPs are currently printed in the server console. Actual email and SMS delivery providers are not integrated.
- OTPs are stored in an in-memory Map and are not shared between multiple server instances.
- OTP generation currently uses "Math.random()".
- Failed OTP attempts do not have a maximum-attempt limit.
- Authentication endpoints do not yet have comprehensive rate limiting.
- Session management needs additional security hardening.
- Automated tests are not currently included.

Do not use this implementation to protect production accounts or sensitive data without addressing these issues and performing security testing.

Future Improvements

- Cryptographically secure OTP generation
- Persistent OTP storage
- Email and SMS provider integration
- OTP attempt limits
- Login and OTP rate limiting
- Stronger session token management
- Automated tests
- Security testing and review

License

This project is licensed under the MIT License. See the "LICENSE" file for details.
