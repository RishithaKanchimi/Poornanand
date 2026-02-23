import { Brush, User, Palette, PenTool } from "lucide-react";

const services = [
  {
    icon: Brush,
    title: "Paintings",
    description:
      "Original oil and acrylic paintings on canvas. From abstract expressions to realistic landscapes, each piece is crafted with meticulous attention to color and composition.",
  },
  {
    icon: User,
    title: "Portraits",
    description:
      "Capture the essence of your loved ones with a custom portrait. Available in oil, charcoal, or pencil, each portrait is a timeless piece of art.",
  },
  {
    icon: Palette,
    title: "Wall Murals",
    description:
      "Transform your space with a one-of-a-kind wall mural. Perfect for homes, businesses, or public spaces seeking a bold artistic statement.",
  },
  {
    icon: PenTool,
    title: "Sketches",
    description:
      "From quick gesture drawings to detailed architectural studies, my sketches capture moments and ideas with expressive line work.",
  },
];

export function Services() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
            Services
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium mb-4">
            What I Offer
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each commission is a collaborative journey, ensuring the final piece 
            reflects your vision while showcasing artistic excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 rounded-lg border border-border bg-card hover:border-foreground/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
