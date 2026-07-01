import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col justify-center gap-6 p-8">
      <div>
        <h1 className="text-3xl font-bold">Inova Game</h1>
        <p className="mt-2 opacity-80">
          Gerencie sua Capacidade para transformar um problema em uma inovação
          implementada. Cada decisão é um trade-off.
        </p>
      </div>

      <nav className="flex gap-4">
        <Link href="/play" className="rounded border border-current px-4 py-2">
          Jogar
        </Link>
      </nav>
    </main>
  );
}
