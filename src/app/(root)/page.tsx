import Link from 'next/link';

export default function RootRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace('/en/');`,
        }}
      />
      <main className="flex min-h-dvh flex-col items-center justify-center bg-paper px-6 text-center text-ink">
        <p className="text-sm text-stone">Julian Bramwell · Monograph Index</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link
            href="/en/"
            className="inline-flex min-h-[44px] items-center border border-ink px-5 text-sm font-medium text-ink hover:border-accent hover:text-accent"
          >
            Enter English Edition
          </Link>
          <Link
            href="/ar/"
            className="inline-flex min-h-[44px] items-center border border-ink/30 px-5 text-sm font-medium text-ink hover:border-accent hover:text-accent"
          >
            النسخة العربية
          </Link>
        </div>
      </main>
    </>
  );
}
