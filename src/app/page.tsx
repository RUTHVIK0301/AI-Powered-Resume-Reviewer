import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ClientOnly from "@/components/ClientOnly";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <ClientOnly>
        <Navbar />
      </ClientOnly>
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900">
          Get Instant Feedback on Your Resume
        </h1>
        <p className="mt-4 max-w-2xl text-lg sm:text-xl text-gray-600">
          Our AI-powered resume reviewer helps you improve your resume to land your dream job.
        </p>
        <div className="mt-8">
          <Link href="/signup">
            <Button variant="signup" size="lg">Get Started</Button>

          </Link>
        </div>
      </main>
      <footer className="py-6 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          &copy; {new Date().getFullYear()} Resume Reviewer. All rights reserved.
        </div>
      </footer>
    </div>
  );
}