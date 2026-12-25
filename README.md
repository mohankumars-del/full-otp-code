Reusable OTP Authentication System

A learning-focused authentication project built with Next.js, TypeScript, PostgreSQL, Prisma ORM, and bcrypt.

This project demonstrates a reusable authentication workflow with email/mobile identifiers, OTP verification, password-based login, database-backed sessions, and password recovery.

Project Status: Development prototype — not production-ready.

Features

- User registration using email or mobile number
- Six-digit OTP generation and verification
- Five-minute OTP expiry
- Sixty-second OTP resend cooldown
- Password-based login
- Login using email or mobile number
- Password hashing using bcrypt
- PostgreSQL database integration
- Prisma ORM
- Database-backed login sessions
- HTTP-only session cookies
- Seven-day session expiry
- Session validation
- Logout
- OTP-based password recovery
- Existing sessions invalidated after password reset

Technology Stack

Technology| Purpose
Next.js 16| Application framework
React 19| User interface
TypeScript| Application development
PostgreSQL| Database
Prisma ORM 7| Database access
bcryptjs| Password hashing
Node.js| Runtime

Authentication Workflow

1. User Registration

1. User enters a username and email address or mobile number.
2. The application generates a six-digit OTP.
3. The OTP is currently displayed in the server console for development.
4. User enters the OTP.
5. The application verifies the OTP.
6. User creates a password.
7. The password is hashed using bcrypt.
8. The user account is saved in PostgreSQL.

2. User Login

1. User enters an email address or mobile number.
2. User enters a password.
3. The application checks the account credentials.
4. The password is verified using bcrypt.
5. A database session is created.
6. The session identifier is stored in an HTTP-only cookie.
7. The session expires after seven days.

3. Forgot Password

1. User enters an email address or mobile number.
2. The application generates an OTP.
3. User verifies the OTP.
4. User enters a new password.
5. The new password is hashed using bcrypt.
6. The database password is updated.
7. Existing sessions for that user are invalidated.

Project Structure

full-otp-code/
│
├── app/
│   ├── api/
│   │   ├── send-otp/
│   │   │   └── route.ts
│   │   ├── verify-otp/
│   │   │   └── route.ts
│   │   ├── signup/
│   │   │   └── route.ts
│   │   ├── login/
│   │   │   └── route.ts
│   │   ├── logout/
│   │   │   └── route.ts
│   │   ├── check-session/
│   │   │   └── route.ts
│   │   └── reset-password/
│   │       └── route.ts
│   │
│   ├── auth/
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   └── ForgotPassword.tsx
│   │
│   ├── lib/
│   │   ├── otpStore.ts
│   │   └── prisma.ts
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── prisma/
│   └── schema.prisma
│
├── prisma7.config.ts
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
├── LICENSE
└── README.md

Getting Started

Prerequisites

Install the following:

- Node.js 20.9 or later
- npm
- PostgreSQL database

1. Clone the Repository

git clone https://github.com/mohankumars-del/full-otp-code.git

cd full-otp-code

2. Install Dependencies

npm install

3. Configure Environment Variables

Create a ".env" file in the project root.

Use ".env.example" as the reference.

Add your PostgreSQL connection string:

DATABASE_URL="postgresql://username:password@localhost:5432/database_name"

Replace the example values with your actual PostgreSQL database credentials.

Never upload your real ".env" file or database credentials to GitHub.

4. Generate Prisma Client

npm run prisma:generate

5. Synchronize the Database Schema

npm run prisma:push

6. Start the Development Server

npm run dev

Open the application:

http://localhost:3000

Available Commands

Command| Description
"npm run dev"| Start development server
"npm run build"| Build the application
"npm run start"| Start production server
"npm run prisma:generate"| Generate Prisma Client
"npm run prisma:push"| Synchronize database schema

Database Models

User

Stores registered user information:

- User ID
- Username
- Email
- Mobile number
- Password hash
- Created date
- Updated date

Session

Stores login session information:

- Session ID
- User ID
- Expiration date
- Creation date

Current Implementation Limitations

This project is currently a development prototype. The following limitations must be addressed before production use.

OTP Security

- OTP generation currently uses "Math.random()", not a cryptographically secure random generator.
- OTPs are stored in an in-memory JavaScript Map.
- OTP data can be lost when the server restarts.
- OTP storage is not shared across multiple application instances.
- Failed OTP attempts do not have a maximum-attempt limit.
- The resend cooldown is maintained in memory and is not a distributed rate-limiting system.
- OTPs are printed in the server console instead of being delivered through an actual email or SMS provider.

Authentication Security

- Login endpoints need additional rate limiting and brute-force protection.
- Session identifiers and session lifecycle need additional security hardening.
- Automated security tests have not yet been added.
- The complete authentication workflow has not undergone an independent security audit.

Testing

- Automated test coverage is not currently included.
- Production deployment has not been validated.

Do not use this prototype to protect production accounts or sensitive information without addressing these limitations and conducting appropriate security testing.

Planned Improvements

- Cryptographically secure OTP generation
- Persistent OTP storage
- Real email OTP delivery
- Real SMS OTP delivery
- OTP verification attempt limits
- Distributed rate limiting
- Stronger session token management
- Automated tests
- Security improvements
- Production deployment validation

License

This project is licensed under the MIT License.

See the "LICENSE" (LICENSE) file for the complete licence terms.

Maintainer

Maintained by Mohan Kumar S.

GitHub: https://github.com/mohankumars-del

Contributions

Suggestions, bug reports, and improvements are welcome.

Please open an issue to discuss proposed changes before submitting significant modifications.
