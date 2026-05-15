'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function submitInquiry(formData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const courseInterest = String(formData.get('courseInterest') || '').trim();

  if (!subject || !message) {
    redirect('/dashboard/contact?error=Subject and message are required');
  }

  const { error } = await supabase.from('inquiries').insert({
    user_id: user.id,
    email: user.email,
    subject,
    message,
    course_interest: courseInterest || null,
  });

  if (error) {
    redirect(`/dashboard/contact?error=${encodeURIComponent(error.message)}`);
  }

  redirect('/dashboard/contact?sent=1');
}
