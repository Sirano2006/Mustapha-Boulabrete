import ScrollReveal from "./ScrollReveal";

const timeline = [
  {
    country: "Germany",
    duration: "22 Years",
    period: "Professional Career",
    description: "Built a robust career foundation in hospitality management, developing leadership skills across diverse hotel operations and guest services.",
    flag: "🇩🇪",
  },
  {
    country: "Portugal",
    duration: "10 Years",
    period: "Industry Transition",
    description: "Transitioned into the automotive mould industry, applying project management expertise and cross-functional leadership in a manufacturing environment.",
    flag: "🇵🇹",
  },
];

const TimelineSection = () => (
  <section id="timeline" className="section-padding relative">
    <div className="max-w-5xl mx-auto relative z-10">
      <ScrollReveal>
        <div className="flex items-center gap-4 mb-4">
          <div className="divider-line flex-1 max-w-[60px]" />
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body">Journey</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-800 tracking-tight mb-16">
          Career <span className="silver-text">Path</span>
        </h2>
      </ScrollReveal>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />

        <div className="space-y-16">
          {timeline.map((item, i) => (
            <ScrollReveal key={item.country} delay={i * 200}>
              <div className={`relative flex flex-col md:flex-row items-start gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_hsl(220_25%_72%/0.4)]" />
                </div>

                {/* Card */}
                <div className="flex-1 ml-16 md:ml-0">
                  <div className="card-modern rounded-2xl p-8 hover:border-primary/20 transition-all duration-500">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl">{item.flag}</span>
                      <div>
                        <h3 className="font-display text-2xl font-800 text-foreground">{item.country}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-primary font-display font-700 text-sm">{item.duration}</span>
                          <span className="text-muted-foreground text-xs">— {item.period}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TimelineSection;
