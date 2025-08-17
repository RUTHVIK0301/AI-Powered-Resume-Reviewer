import Link from "next/link";
import { Button } from "./ui/button"; // make sure path is lowercase

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-black">
              Resume Reviewer
            </Link>
          </div>
          <div className="flex items-center gap-3">
            {/* 🔹 Login button */}
            <Button asChild variant="login" size="sm">
              <Link href="/login">Login</Link>
            </Button>

            {/* 🔹 Sign Up button */}
            <Button asChild variant="signup" size="sm">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
