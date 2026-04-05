import { Briefcase, Globe, Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const aboutCards = [
  {
    icon: Star,
    title: "Introduction",
    number: "01",
    text: "With 22 years of professional experience in Germany and over 10 years in Portugal's automotive mould industry, I bring deep expertise in hospitality management and project leadership to every endeavor.",
  },
  {
    icon: Briefcase,
    title: "Experience & Expertise",
    number: "02",
    text: "Proven leadership in Front Office Operations, Night Audit, and Concierge services. Committed to delivering high-standard guest experiences aligned with LHW, Forbes, and LQA benchmarks.",
  },
  {
    icon: Globe,
    title: "International Experience",
    number: "03",
    text: "A skilled communicator and decisive leader, thriving in fast-paced, multicultural environments across Europe. Adept at bridging cultures and building lasting professional relationships.",
  },
];

const AboutSection = () => (
  <section id="about" className="section-padding relative">
    <div className="glow-orb w-[300px] h-[300px] bg-primary top-20 left-0 animate-pulse-slow" />
    <div className="max-w-6xl mx-auto relative z-10">
      <ScrollReveal>
        <div className="flex items-center gap-4 mb-4">
          <div className="divider-line flex-1 max-w-[60px]" />
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body">About</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-800 tracking-tight mb-16">
          Who I <span className="silver-text">Am</span>
        </h2>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {aboutCards.map((card, i) => (
          <ScrollReveal key={card.title} delay={i * 120}>
            <div className="card-modern rounded-2xl p-8 h-full group hover:border-primary/20 transition-all duration-500">
              <span className="font-display text-5xl font-900 text-border/60 group-hover:text-primary/15 transition-colors">{card.number}</span>
              <div className="flex items-center gap-3 mt-4 mb-4">
                <card.icon className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg font-700 text-foreground">{card.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{card.text}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
