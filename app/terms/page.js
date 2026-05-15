import PublicNav from '@/components/PublicNav';

export const metadata = { title: 'Terms of Service - DCompiler Academy' };

export default function TermsPage() {
  return (
    <>
      <PublicNav />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 prose">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-700">
          By using DCompiler Academy you agree to these basic terms. Replace this
          placeholder with your formal terms before going live.
        </p>
      </main>
    </>
  );
}
