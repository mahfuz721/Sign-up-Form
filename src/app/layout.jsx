import "./globals.css";

export const metadata = {
  title: "Frontend Auth Forms - Next.js (JS)",
  description: "Beginner-friendly Next.js JavaScript authentication forms with error handling",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-4">
        {children}
      </body>
    </html>
  );
}
