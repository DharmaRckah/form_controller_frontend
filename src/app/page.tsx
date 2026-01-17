import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">MERN Machine Test</h1>
        <p className="text-gray-600 mb-6">
          Authentication & Multi-Step Form Demo
        </p>

        <div className="flex flex-col gap-3">
          <Link href="/login" className="btn-primary">
            Login
          </Link>
          <Link href="/signup" className="btn-secondary">
            Signup
          </Link>
          <Link href="/dashboard" className="btn-outline">
            Dashboard
          </Link>
          <Link href="/stepper-form" className="btn-outline">
            Stepper Form
          </Link>
        </div>
      </div>
    </div>
  );
}
