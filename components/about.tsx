"use client";

import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-400 text-white overflow-hidden"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/3 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] rounded-xl overflow-hidden group">
            <Image
              src="/OMS_8609.JPG"
              alt="Elena Rivera in her studio"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          {/* Content */}
          <div className="animate-fade-in-up">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 mb-3">
              About
            </p>

            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              The Artist Behind the Canvas
            </h2>

            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>
                With over eight years of experience in the fine arts, I have devoted my creative journey to expressing emotion, culture, and the beauty of the world through diverse artistic forms. 
                My work blends traditional techniques with contemporary expression, allowing each piece to tell a unique and meaningful story
              </p>

              <p>
                Trained in classical methods and continuously evolving through practice and exploration,
                 I have developed a versatile style that spans portraits, murals, sketches, and mixed-media artworks. My creations aim not only to capture visual likeness but also to convey depth, personality, and feeling
              </p>

              <p>
                Every artwork I create is approached with patience, precision, and passion. Whether working on a detailed portrait, a large mural, or a subtle pencil composition, 
                my goal is to produce pieces that resonate emotionally and remain timeless in their appeal
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-/10">
              {[
                { value: "8+", label: "Years Experience" },
                { value: "200+", label: "Artworks Created" },
                { value: "50+", label: "Exhibitions" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="font-serif text-3xl font-medium text-white">
                    {stat.value}
                  </p>
                  <p className="text-sm text-white mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* local animation */}
      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

