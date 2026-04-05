import { useState, FormEvent } from "react";
import { Phone, Mail, Linkedin, Send, ArrowUpRight, ShieldCheck, Loader2, KeyRound, CheckCircle2 } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

type FormStep = "form" | "code-sent" | "verified" | "sent";

const StatsContactSection = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<FormStep>("form");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const stats = [
    { end: 32, suffix: "+", label: "Years Experience" },
    { end: 50, suffix: "+", label: "Projects Delivered" },
    { end: 5, suffix: "+", label: "Languages" },
  ];

  const contacts = [
    { icon: Phone, label: "Switzerland", value: "+41 766 280 266", href: "tel:+41766280266" },
    { icon: Phone, label: "Portugal", value: "+351 917 803 429", href: "tel:+351917803429" },
    { icon: Mail, label: "Email", value: "mboulabrete@gmail.com", href: "mailto:mboulabrete@gmail.com" },
    { icon: Linkedin, label: "LinkedIn", value: "boulabrete", href: "https://linkedin.com/in/boulabrete" },
  ];

  const handleSendCode = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-verification-code", {
        body: { email: formData.email },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setStep("code-sent");
      toast({ title: "Verification code sent!", description: "Check your inbox for the 6-digit code." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to send code", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (code.length !== 6) return;
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("verify-code", {
        body: { email: formData.email, code },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setStep("verified");
      toast({ title: "Email verified!", description: "You can now send your message." });
    } catch (err: any) {
      toast({ title: "Verification failed", description: err.message || "Invalid or expired code", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-message", {
        body: formData,
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setStep("sent");
      toast({ title: "Message sent successfully!" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to send message", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-background border border-border rounded-xl px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all font-body";
  const btnClass = "w-full font-display font-700 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Stats band */}
      <div className="border-y border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto px-6 py-16 md:px-12">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div className="text-center">
                  <div className="stat-number text-4xl md:text-6xl silver-text mb-2">
                    <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                  </div>
                  <div className="text-muted-foreground text-xs md:text-sm tracking-wide uppercase">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="section-padding relative">
        <div className="glow-orb w-[400px] h-[400px] bg-primary bottom-0 right-0 animate-pulse-slow" />
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <div className="divider-line flex-1 max-w-[60px]" />
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body">Contact</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-800 tracking-tight mb-16">
              Let's <span className="silver-text">Connect</span>
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <ScrollReveal>
              <div className="space-y-4">
                {contacts.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="card-modern rounded-xl p-5 flex items-center gap-5 group hover:border-primary/20 transition-all duration-500"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-all">
                      <c.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-muted-foreground mb-0.5">{c.label}</div>
                      <div className="text-sm font-500 text-foreground truncate">{c.value}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={150}>
              <div className="card-modern rounded-2xl p-8">
                {step === "sent" ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-700 text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm mb-6">Thank you for reaching out. I'll get back to you soon.</p>
                    <button
                      onClick={() => { setStep("form"); setFormData({ name: "", email: "", message: "" }); setCode(""); }}
                      className="text-primary text-sm font-500 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 mb-6">
                      <h3 className="font-display text-xl font-700 text-foreground">Send a Message</h3>
                      {step === "verified" && (
                        <span className="inline-flex items-center gap-1 text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                          <ShieldCheck className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </div>

                    {/* Step indicator */}
                    <div className="flex items-center gap-2 mb-6">
                      {["Fill Form", "Verify Email", "Send"].map((label, i) => {
                        const stepIndex = step === "form" ? 0 : step === "code-sent" ? 1 : 2;
                        return (
                          <div key={label} className="flex items-center gap-2 flex-1">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-600 shrink-0 transition-colors ${
                              i <= stepIndex ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                            }`}>
                              {i + 1}
                            </div>
                            <span className={`text-xs hidden sm:block transition-colors ${
                              i <= stepIndex ? "text-foreground" : "text-muted-foreground"
                            }`}>{label}</span>
                            {i < 2 && <div className={`flex-1 h-px transition-colors ${i < stepIndex ? "bg-primary/40" : "bg-border"}`} />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Form fields - always visible but disabled after code sent */}
                    <form onSubmit={handleSendCode} className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        required
                        disabled={step !== "form"}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`${inputClass} disabled:opacity-60`}
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        required
                        disabled={step !== "form"}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`${inputClass} disabled:opacity-60`}
                      />
                      <textarea
                        placeholder="Your Message"
                        required
                        rows={3}
                        disabled={step !== "form"}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${inputClass} disabled:opacity-60 resize-none`}
                      />

                      {step === "form" && (
                        <button type="submit" disabled={loading} className={`${btnClass} bg-secondary text-foreground border border-border hover:border-primary/30`}>
                          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                          Send Verification Code
                        </button>
                      )}
                    </form>

                    {/* Verification code input */}
                    {step === "code-sent" && (
                      <div className="mt-6 pt-6 border-t border-border space-y-4">
                        <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to <span className="text-foreground font-500">{formData.email}</span></p>
                        <div className="flex justify-center">
                          <InputOTP maxLength={6} value={code} onChange={setCode}>
                            <InputOTPGroup>
                              {[0, 1, 2, 3, 4, 5].map((i) => (
                                <InputOTPSlot key={i} index={i} className="w-11 h-12 text-lg bg-background border-border" />
                              ))}
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        <button
                          onClick={handleVerifyCode}
                          disabled={loading || code.length !== 6}
                          className={`${btnClass} bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(220_25%_72%/0.3)]`}
                        >
                          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                          Verify Code
                        </button>
                        <button
                          onClick={() => { setStep("form"); setCode(""); }}
                          className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Resend or change email
                        </button>
                      </div>
                    )}

                    {/* Send message button */}
                    {step === "verified" && (
                      <div className="mt-6 pt-6 border-t border-border">
                        <button
                          onClick={handleSendMessage}
                          disabled={loading}
                          className={`${btnClass} bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(220_25%_72%/0.3)]`}
                        >
                          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                          Send Message
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsContactSection;
