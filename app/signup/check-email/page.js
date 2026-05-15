import Link from 'next/link';
import PublicNav from '@/components/PublicNav';

export const metadata = { title: 'Confirm your email - DCompiler Academy' };

export default function CheckEmailPage() {
  return (
    <>
      <PublicNav />
      <main className="flex min-h-[80vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md card text-center">
          <h1 className="text-2xl font-bold text-gray-900">Check your email</h1>
          <p className="mt-2 text-sm text-gray-600">
            We&apos;ve sent you a confirmation link. Click it to activate your
            account, then log in.
          </p>
          <Link href="/login" className="btn-primary mt-6 inline-flex">
            Go to login
          </Link>
        </div>
      </main>
    </>
  );
}
