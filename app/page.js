import Link from 'next/link';
import PublicNav from '@/components/PublicNav';

const courses = [
  { title: 'C Programming', desc: 'Foundations of systems programming, memory, and pointers.', icon: 'C' },
  { title: 'C++', desc: 'Object-oriented design, STL, and modern C++ features.', icon: '++' },
  { title: 'Java', desc: 'Core Java, OOP, collections, and enterprise patterns.', icon: 'J' },
  { title: 'SQL & Databases', desc: 'Querying, indexing, joins, and database design.', icon: 'SQL' },
  { title: 'Web Development', desc: 'HTML, CSS, JavaScript, React, and Node.js full-stack.', icon: 'WEB' },
  { title: 'Mobile App Development', desc: 'Build Android and cross-platform apps with Flutter.', icon: 'APP' },
];

export default function Home() {
  return (
    <>
      <PublicNav />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-brand-50 to-white">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                  Industry-led training
                </span>
                <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  Master programming.
                  <br />
                  <span className="text-brand-600">Build your career.</span>
                </h1>
                <p className="mt-6 text-lg text-gray-600">
                  DCompiler Academy trains students in C, C++, Java, SQL, Web, and
                  Mobile App development with hands-on projects, mentor support,
                  and career guidance.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/signup" className="btn-primary">
                    Start learning today
                  </Link>
                  <Link href="#courses" className="btn-secondary">
                    Browse courses
                  </Link>
                </div>
                <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
                  <Stat label="Students trained" value="2,500+" />
                  <Stat label="Courses" value="6" />
                  <Stat label="Placement support" value="Yes" />
                </dl>
              </div>
              <div className="relative">
                <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-200">
                  <pre className="overflow-x-auto rounded-md bg-gray-900 p-4 text-xs text-green-300">
{`// Welcome to DCompiler Academy
#include <stdio.h>

int main() {
    printf("Hello, future engineer!\\n");
    return 0;
}`}
                  </pre>
                  <p className="mt-4 text-sm text-gray-600">
                    Learn by doing. Every course includes capstone projects you
                    can showcase to employers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Our Courses
              </h2>
              <p className="mt-2 text-gray-600">
                From fundamentals to full-stack and mobile, choose your path.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((c) => (
                <div key={c.title} className="card hover:shadow-md transition">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700 text-sm font-bold">
                      {c.icon}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {c.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-gray-600">{c.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/signup" className="btn-primary">
                Sign up to enroll
              </Link>
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Why DCompiler Academy?
              </h2>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <Feature
                title="Project-based learning"
                desc="Build real applications with each course, not just slides."
              />
              <Feature
                title="Live mentor support"
                desc="Weekly office hours and code reviews from industry experts."
              />
              <Feature
                title="Career guidance"
                desc="Resume reviews, mock interviews, and placement assistance."
              />
            </div>
          </div>
        </section>

        <footer className="border-t border-gray-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} DCompiler Academy. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              <a href="/privacy" className="hover:text-brand-700">Privacy</a>
              <a href="/terms" className="hover:text-brand-700">Terms</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="text-2xl font-bold text-gray-900">{value}</dd>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}
