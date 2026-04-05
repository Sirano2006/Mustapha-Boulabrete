import { Hotel, FolderKanban, TrendingUp, Languages, Users, CalendarCheck, Award } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const skills = [
  { icon: Hotel, title: "Hospitality Expertise", desc: "Front office, concierge, and guest relations at the highest luxury standards." },
  { icon: FolderKanban, title: "Project Management", desc: "End-to-end planning, execution, and delivery of complex projects." },
  { icon: TrendingUp, title: "Marketing Strategy", desc: "Data-driven marketing approaches for brand growth and positioning." },
  { icon: Languages, title: "Multilingual Communication", desc: "Fluent across multiple languages, bridging cultures effortlessly." },
  { icon: Users, title: "Public Relations", desc: "Building and nurturing relationships with media and stakeholders." },
  { icon: CalendarCheck, title: "Sales & Event Management", desc: "Curating memorable events and driving revenue growth." },
  { icon: Award, title: "Team Leadership", desc: "Inspiring and leading diverse, high-performing teams." },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 bg-secondary/30" />
    <div className="max-w-6xl mx-auto relative z-10">
      <ScrollReveal>
        <div className="flex items-center gap-4 mb-4">
          <div className="divider-line flex-1 max-w-[60px]" />
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body">Expertise</span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-800 tracking-tight mb-16">
          Core <span className="silver-text">Skills</span>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill, i) => (
          <ScrollReveal key={skill.title} delay={i * 80}>
            <div className="card-modern rounded-2xl p-7 group hover:border-primary/20 transition-all duration-500 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500">
                <skill.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-sm font-700 text-foreground mb-1.5">{skill.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{skill.desc}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
