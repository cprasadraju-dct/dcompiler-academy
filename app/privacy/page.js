import PublicNav from '@/components/PublicNav';

export const metadata = { title: 'Privacy Policy - DCompiler Academy' };

export default function PrivacyPage() {
  return (
    <>
      <PublicNav />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 prose">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-700">
          DCompiler Academy respects your privacy. This page describes the data we
          collect and how we use it.
        </p>
        <h2 className="mt-8 text-xl font-semibold">Cookies</h2>
        <p className="text-gray-700 mt-2">
          We use essential cookies to keep you logged in. Optional analytics
          cookies are only set if you accept them.
        </p>
        <h2 className="mt-8 text-xl font-semibold">Account data</h2>
        <p className="text-gray-700 mt-2">
          When you create an account we store your email, name, and enrollment
          history. You can update or delete your profile at any time.
        </p>
        <h2 className="mt-8 text-xl font-semibold">Contact</h2>
        <p className="text-gray-700 mt-2">
          For privacy questions, email{' '}
          <a className="text-brand-600 underline" href="mailto:privacy@dcompilertechnologies.com">
            privacy@dcompilertechnologies.com
          </a>
          .
        </p>
      </main>
    </>
  );
}
