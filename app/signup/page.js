import Link from 'next/link';
import PublicNav from '@/components/PublicNav';
import { signup } from './actions';

export const metadata = { title: 'Sign up - DCompiler Academy' };

export default function SignupPage({ searchParams }) {
  const error = searchParams?.error;

  return (
    <>
      <PublicNav />
      <main className="flex min-h-[80vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md card">
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="mt-1 text-sm text-gray-600">
            Start your learning journey with DCompiler Academy.
          </p>

          {error && (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <form action={signup} className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="fullName">Full name</label>
              <input id="fullName" name="fullName" type="text" required className="input" autoComplete="name" />
            </div>
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="input" autoComplete="email" />
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" />
              <p className="mt-1 text-xs text-gray-500">At least 8 characters.</p>
            </div>
            <button type="submit" className="btn-primary w-full">Create account</button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-brand-600 underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
