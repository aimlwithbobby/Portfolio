export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <iframe
        src="/Bobby_Resume.pdf"
        className="h-[80vh] w-full max-w-4xl rounded-xl border border-border shadow-lg"
      />

      <a
        href="/Bobby_Resume.pdf"
        download="Bobby_Resume.pdf"
        className="inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-medium transition hover:bg-black/5"
      >
        Download Resume
      </a>
    </div>
  );
}