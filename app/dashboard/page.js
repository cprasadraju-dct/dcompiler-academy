import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardHome() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .maybeSingle();

  const { count: enrolledCount } = await supabase
    .from('enrollments')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const { count: courseCount } = await supabase
    .from('courses')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true);

  const greeting = profile?.full_name
    ? `Welcome back, ${profile.full_name.split(' ')[0]}!`
    : 'Welcome back!';

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">{greeting}</h1>
      <p className="mt-2 text-gray-600">
        Here&apos;s a quick look at your learning journey.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <Stat label="Courses available" value={courseCount ?? '—'} />
        <Stat label="My enrollments" value={enrolledCount ?? 0} />
        <Stat label="Account email" value={user.email} small />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <ActionCard
          title="Browse the course catalog"
          desc="Explore C, C++, Java, SQL, Web and Mobile development tracks."
          href="/dashboard/courses"
          cta="View courses"
        />
        <ActionCard
          title="Manage your profile"
          desc="Update your name and account details."
          href="/dashboard/profile"
          cta="Edit profile"
        />
        <ActionCard
          title="See enrolled courses"
          desc="Pick up where you left off."
          href="/dashboard/my-courses"
          cta="My courses"
        />
        <ActionCard
          title="Need help?"
          desc="Reach out to our team about any course or enrollment."
          href="/dashboard/contact"
          cta="Contact us"
        />
      </div>
    </div>
  );
}

function Stat({ label, value, small }) {
  return (
    <div className="card">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className={`mt-1 ${small ? 'text-base' : 'text-3xl'} font-bold text-gray-900 break-words`}>
        {value}
      </p>
    </div>
  );
}

function ActionCard({ title, desc, href, cta }) {
  return (
    <div className="card flex flex-col">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-gray-600">{desc}</p>
      <Link href={href} className="btn-primary mt-4 w-fit">
        {cta}
      </Link>
    </div>
  );
}
