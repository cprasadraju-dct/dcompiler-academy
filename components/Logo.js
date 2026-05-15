export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-bold">
        D
      </span>
      <span className="font-semibold text-gray-900">
        DCompiler <span className="text-brand-600">Academy</span>
      </span>
    </span>
  );
}
