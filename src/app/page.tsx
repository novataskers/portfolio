import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Certifications } from "@/components/certifications";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Projects />
        <Certifications />
      </main>
    </div>
  );
}
