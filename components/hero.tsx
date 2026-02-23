import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
      <div className="max-w-4xl text-center">
        <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
          Visual Artist
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6 text-balance">
          Creating Art That Speaks to the Soul
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          I'm Poornanand, a visual artist specializing in paintings, portraits, 
          wall murals, and hand-drawn sketches. Each piece tells a unique story through color, 
          texture, and emotion.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="px-8">
            <Link href="#work">
              View My Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          {/* <Button asChild variant="outline" size="lg" className="px-8 bg-white">
            <Link href="#contact">Commission Art</Link>
          </Button> */}
        </div>
      </div>
    </section>
  );
}
