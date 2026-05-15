import { createClient } from '@/lib/supabase/server';
import { enroll } from './actions';

export const metadata = { title: 'Course catalog - DCompiler Academy' };

export default async function CoursesPage({ searchParams }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: courses } = await supabase
    .from('courses')
    .select('id, title, slug, description, level, duration_weeks, icon')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const { data: myEnrollments } = await supabase
    .from('enrollments')
    .select('course_id')
    .eq('user_id', user.id);

  const enrolledIds = new Set((myEnrollments || []).map((e) => e.course_id));
  const error = searchParams?.error;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Course catalog</h1>
      <p className="mt-2 text-gray-600">
        Choose a course and enroll to add it to your dashboard.
      </p>

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(courses || []).map((c) => {
          const isEnrolled = enrolledIds.has(c.id);
          return (
            <div key={c.id} className="card flex flex-col">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700 text-sm font-bold">
                  {c.icon || c.title.slice(0, 2).toUpperCase()}
                </span>
                <h3 className="text-lg font-semibold text-gray-900">{c.title}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm text-gray-600">{c.description}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-500">
                <div>
                  <dt className="uppercase tracking-wide">Level</dt>
                  <dd className="font-medium text-gray-700">{c.level}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide">Duration</dt>
                  <dd className="font-medium text-gray-700">
                    {c.duration_weeks} weeks
                  </dd>
                </div>
              </dl>
              <form action={enroll} className="mt-4">
                <input type="hidden" name="courseId" value={c.id} />
                <button
                  type="submit"
                  disabled={isEnrolled}
                  className={isEnrolled ? 'btn-secondary w-full !cursor-default' : 'btn-primary w-full'}
                >
                  {isEnrolled ? 'Enrolled' : 'Enroll'}
                </button>
              </form>
            </div>
          );
        })}
      </div>

      {(!courses || courses.length === 0) && (
        <p className="mt-12 text-center text-gray-500">
          No courses are available yet. Run the seed SQL in your Supabase project
          (see <code>supabase/schema.sql</code>) to load the catalog.
        </p>
      )}
    </div>
  );
}
