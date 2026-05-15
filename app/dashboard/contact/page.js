import { createClient } from '@/lib/supabase/server';
import { submitInquiry } from './actions';

export const metadata = { title: 'Contact us - DCompiler Academy' };

export default async function ContactPage({ searchParams }) {
  const supabase = createClient();
  const { data: courses } = await supabase
    .from('courses')
    .select('id, title')
    .eq('is_active', true)
    .order('sort_order');

  const error = searchParams?.error;
  const sent = searchParams?.sent === '1';

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900">Contact us</h1>
      <p className="mt-2 text-gray-600">
        Questions about a course or your enrollment? Send us a note and our team
        will get back to you.
      </p>

      <section className="mt-8 card">
        {sent && (
          <div className="mb-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            Thanks! Your message has been received. We&apos;ll reply by email.
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <form action={submitInquiry} className="space-y-4">
          <div>
            <label className="label" htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" required className="input" />
          </div>
          <div>
            <label className="label" htmlFor="courseInterest">Course of interest (optional)</label>
            <select
              id="courseInterest"
              name="courseInterest"
              className="input"
              defaultValue=""
            >
              <option value="">— Select a course —</option>
              {(courses || []).map((c) => (
                <option key={c.id} value={c.title}>{c.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="input"
              placeholder="Tell us how we can help…"
            />
          </div>
          <button type="submit" className="btn-primary">Send message</button>
        </form>
      </section>

      <p className="mt-6 text-sm text-gray-500">
        Or email us directly at{' '}
        <a className="text-brand-600 underline" href="mailto:hello@dcompilertechnologies.com">
          hello@dcompilertechnologies.com
        </a>
      </p>
    </div>
  );
}
