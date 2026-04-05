import profilePhoto from "@/assets/mustapha-photo.jpg";
import { ArrowDown, Mail } from "lucide-react";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Orbs */}
    <div className="glow-orb w-[500px] h-[500px] bg-primary top-0 right-0 animate-pulse-slow" />
    <div className="glow-orb w-[400px] h-[400px] bg-primary bottom-0 left-0 animate-pulse-slow" style={{ animationDelay: "2s" }} />

    {/* Grid lines */}
    <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
      backgroundImage: "linear-gradient(hsl(220 25% 72%) 1px, transparent 1px), linear-gradient(90deg, hsl(220 25% 72%) 1px, transparent 1px)",
      backgroundSize: "80px 80px"
    }} />

    <div className="section-padding w-full relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <span className="inline-block text-xs font-body tracking-[0.35em] uppercase text-muted-foreground border border-border px-4 py-2 rounded-full mb-8">
                Portfolio — 2026
              </span>
            </div>

            <h1 className="opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <span className="block font-display text-5xl md:text-7xl lg:text-8xl font-900 tracking-tight leading-[0.9] mb-2">
                MUSTAPHA
              </span>
              <span className="block font-display text-5xl md:text-7xl lg:text-8xl font-900 tracking-tight leading-[0.9] shimmer-text">
                BOULABRET
              </span>
            </h1>

            <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <div className="divider-line w-24 my-8 mx-auto lg:mx-0" />
              <p className="font-display text-lg md:text-xl font-500 text-primary tracking-wide mb-3">
                Senior Hospitality & Project Management Expert
              </p>
              <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto lg:mx-0 leading-relaxed">
                Delivering excellence through experience, leadership, and innovation.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mt-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.7s" }}>
              <a href="#contact" className="group inline-flex items-center gap-2.5 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-display font-600 text-sm tracking-wide hover:shadow-[0_0_30px_hsl(220_25%_72%/0.3)] transition-all duration-300">
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
              <a href="#about" className="group inline-flex items-center gap-2.5 border border-border text-foreground px-8 py-3.5 rounded-full font-display font-600 text-sm tracking-wide hover:border-primary/50 hover:text-primary transition-all duration-300">
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                View My Work
              </a>
            </div>
          </div>

          {/* Right - Photo */}
          <div className="shrink-0 opacity-0 animate-scale-up" style={{ animationDelay: "0.5s" }}>
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-primary/10 animate-float" />
              <div className="absolute -inset-8 rounded-full border border-primary/5" />
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-border relative">
                <img
                  src={profilePhoto}
                  alt="Mustapha Boulabret"
                  className="w-full h-full object-cover"
                  width={320}
                  height={320}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              {/* Accent dot */}
              <div className="absolute bottom-4 right-4 w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_hsl(220_25%_72%/0.5)]" />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.5s" }}>
      <div className="w-5 h-8 border border-primary/30 rounded-full flex justify-center">
        <div className="w-1 h-2.5 bg-primary/50 rounded-full mt-1.5 animate-float" />
      </div>
    </div>
  </section>
);

export default HeroSection;
