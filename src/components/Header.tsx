import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800/50 pointer-events-auto">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-blue-600 dark:bg-blue-500 inline-block" />
          <span>Formaet</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          <Link href="#design" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Design</Link>
          <Link href="#materials" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Materials</Link>
          <Link href="#configurator" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Configurator</Link>
        </nav>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-green-500 dark:text-green-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Shopify Connected
          </span>
        </div>
      </div>
    </header>
  );
}
