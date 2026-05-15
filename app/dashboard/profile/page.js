import { createClient } from '@/lib/supabase/server';
import { updateProfile, updatePassword } from './actions';

export const metadata = { title: 'Profile - DCompiler Academy' };

export default async function ProfilePage({ searchParams }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, phone')
    .eq('id', user.id)
    .maybeSingle();

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
      <p className="mt-2 text-gray-600">Manage your account information.</p>

      <section className="mt-8 card">
        <h2 className="text-lg font-semibold text-gray-900">Personal details</h2>

        {searchParams?.error && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {searchParams.error}
          </div>
        )}
        {searchParams?.saved && (
          <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            Profile updated.
          </div>
        )}

        <form action={updateProfile} className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" defaultValue={user.email} disabled className="input bg-gray-50" />
            <p className="mt-1 text-xs text-gray-500">
              Email is managed via your authentication account.
            </p>
          </div>
          <div>
            <label className="label" htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              defaultValue={profile?.full_name || user.user_metadata?.full_name || ''}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone (optional)</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={profile?.phone || ''}
              className="input"
              placeholder="+1 555 0100"
            />
          </div>
          <button type="submit" className="btn-primary">Save changes</button>
        </form>
      </section>

      <section className="mt-8 card">
        <h2 className="text-lg font-semibold text-gray-900">Change password</h2>

        {searchParams?.pwerror && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {searchParams.pwerror}
          </div>
        )}
        {searchParams?.pwsaved && (
          <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            Password updated.
          </div>
        )}

        <form action={updatePassword} className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="password">New password</label>
            <input id="password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" />
          </div>
          <div>
            <label className="label" htmlFor="confirm">Confirm password</label>
            <input id="confirm" name="confirm" type="password" required minLength={8} className="input" autoComplete="new-password" />
          </div>
          <button type="submit" className="btn-primary">Update password</button>
        </form>
      </section>
    </div>
  );
}
