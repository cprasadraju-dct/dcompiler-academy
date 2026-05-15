'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function enroll(formData) {
  const courseId = String(formData.get('courseId') || '');
  if (!courseId) return;

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { error } = await supabase
    .from('enrollments')
    .insert({ user_id: user.id, course_id: courseId });

  // Ignore unique-violation (already enrolled) errors
  if (error && error.code !== '23505') {
    redirect(`/dashboard/courses?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath('/dashboard/courses');
  revalidatePath('/dashboard/my-courses');
  redirect('/dashboard/my-courses?enrolled=1');
}

export async function unenroll(formData) {
  const courseId = String(formData.get('courseId') || '');
  if (!courseId) return;

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  await supabase
    .from('enrollments')
    .delete()
    .eq('user_id', user.id)
    .eq('course_id', courseId);

  revalidatePath('/dashboard/courses');
  revalidatePath('/dashboard/my-courses');
}
