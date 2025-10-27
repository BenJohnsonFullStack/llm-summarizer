import ButtonMessage from "./components/ButtonMessage";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      <h1 className="text-3xl font-bold">Hello from frontend</h1>
      <ButtonMessage />
    </main>
  );
}
