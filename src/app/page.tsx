import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Projects />
      </main>
    </div>
  );
}
