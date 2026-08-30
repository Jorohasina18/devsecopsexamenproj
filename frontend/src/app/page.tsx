import Clock from "@/components/Clock";
import Weather from "@/components/Weather";
import TodoList from "@/components/TodoList";
import Wallpaper from "@/components/Wallpaper";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Wallpaper />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="w-full max-w-4xl space-y-6">
          <Clock />
          <Weather />
          <TodoList />
        </div>
      </div>
    </main>
  );
}