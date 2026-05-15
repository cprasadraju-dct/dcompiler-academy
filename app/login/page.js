import Link from 'next/link';
import PublicNav from '@/components/PublicNav';
import { login } from './actions';

export const metadata = { title: 'Log in - DCompiler Academy' };

export default function LoginPage({ searchParams }) {
  const error = searchParams?.error;
  const next = searchParams?.next || '/dashboard';

  return (
    <>
      <PublicNav />
      <main className="flex min-h-[80vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md card">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-600">
            Log in to access your dashboard and courses.
          </p>

          {error && (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <form action={login} className="mt-6 space-y-4">
            <input type="hidden" name="next" value={next} />
            <div>
              <label className="label" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="input" autoComplete="email" />
            </div>
            <div>
              <label className="label" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required className="input" autoComplete="current-password" />
            </div>
            <button type="submit" className="btn-primary w-full">Log in</button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-brand-600 underline">
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
