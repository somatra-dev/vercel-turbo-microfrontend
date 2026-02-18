import Link from "next/link";
import { Button } from '../../../packages/ui/components/ui/button'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold">
            Root (Next.js)
          </Link>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link
              href="/admin"
              className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50"
            >
              Admin (React)
            </Link>
            <Link
              href="/docs"
              className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50"
            >
              Docs (Angular)
            </Link>
            <Link
              href="/vue/"
              className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50"
            >
              Vue
            </Link>

          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-semibold">Microfrontend Home</h1>
        <p className="mt-3 text-slate-600">
          This is the root shell. Use the navbar to switch between React, Angular, and Vue apps.
        </p>
        <Button variant="outline" className="text-white">Button</Button>
      </main>
    </div>
  );
}
