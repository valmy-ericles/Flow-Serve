export default function DashboardPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-black">
      <main className="w-full max-w-md text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Bem-vindo
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Você está autenticado.
        </p>
      </main>
    </div>
  );
}
