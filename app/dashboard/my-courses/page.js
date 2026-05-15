import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { unenroll } from '../courses/actions';

export const metadata = { title: 'My courses - DCompiler Academy' };

export default async function MyCoursesPage({ searchParams }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: enrollments } = await supabase
    .from('enrollments')
    .select(
      'enrolled_at, course:courses ( id, title, description, level, duration_weeks, icon )'
    )
    .eq('user_id', user.id)
    .order('enrolled_at', { ascending: false });

  const justEnrolled = searchParams?.enrolled === '1';

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">My courses</h1>
      <p className="mt-2 text-gray-600">
        Courses you&apos;re currently enrolled in.
      </p>

      {justEnrolled && (
        <div className="mt-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          You&apos;re enrolled! See your new course below.
        </div>
      )}

      {!enrollments || enrollments.length === 0 ? (
        <div className="mt-10 card text-center">
          <p className="text-gray-700">You haven&apos;t enrolled in any courses yet.</p>
          <Link href="/dashboard/courses" className="btn-primary mt-4 inline-flex">
            Browse courses
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {enrollments.map((e) => {
            const c = e.course;
            if (!c) return null;
            return (
              <div key={c.id} className="card flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700 text-sm font-bold">
                    {c.icon || c.title.slice(0, 2).toUpperCase()}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900">{c.title}</h3>
                </div>
                <p className="mt-3 flex-1 text-sm text-gray-600">{c.description}</p>
                <p className="mt-3 text-xs text-gray-500">
                  Enrolled on {new Date(e.enrolled_at).toLocaleDateString()}
                </p>
                <form action={unenroll} className="mt-4">
                  <input type="hidden" name="courseId" value={c.id} />
                  <button type="submit" className="btn-secondary w-full">
                    Unenroll
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
