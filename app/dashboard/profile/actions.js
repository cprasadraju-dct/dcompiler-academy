'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function updateProfile(formData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const fullName = String(formData.get('fullName') || '').trim();
  const phone = String(formData.get('phone') || '').trim();

  if (!fullName) {
    redirect('/dashboard/profile?error=Name cannot be empty');
  }

  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      full_name: fullName,
      phone: phone || null,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    redirect(`/dashboard/profile?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath('/dashboard/profile');
  revalidatePath('/dashboard');
  redirect('/dashboard/profile?saved=1');
}

export async function updatePassword(formData) {
  const supabase = createClient();

  const password = String(formData.get('password') || '');
  const confirm = String(formData.get('confirm') || '');

  if (password.length < 8) {
    redirect('/dashboard/profile?pwerror=Password must be at least 8 characters');
  }
  if (password !== confirm) {
    redirect('/dashboard/profile?pwerror=Passwords do not match');
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    redirect(`/dashboard/profile?pwerror=${encodeURIComponent(error.message)}`);
  }

  redirect('/dashboard/profile?pwsaved=1');
}
