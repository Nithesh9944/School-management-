import "./globals.css";
import Link from 'next/link';

export const metadata = {
  title: "EduClass - Offline Classroom Demo",
  description: "A local-storage-only classroom demo for teachers and students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
        {/* Navbar */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/75 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600 transition-transform hover:scale-105 duration-200">
              <span className="text-2xl">EduClass</span>
            </Link>
            
            <nav className="flex items-center gap-6">
              <Link href="/teacher" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors duration-200">
                Teacher Hub
              </Link>
              <Link href="/student" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors duration-200">
                Student Join
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} EduClass. Offline sample app.
            </p>
            <div className="flex gap-4">
              <span className="text-xs text-slate-400">Saved locally in your browser</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
