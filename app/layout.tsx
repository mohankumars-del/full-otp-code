// Used to provide the root layout for the reusable authentication application
// Language: TypeScript (TSX)

import "./globals.css";

export const metadata = {
  title: "Reusable OTP Authentication",
  description:
    "Reusable email and mobile OTP authentication system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
