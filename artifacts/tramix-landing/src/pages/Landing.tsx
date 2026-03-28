import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, Menu, X, ArrowRight, ChevronRight, Zap, Shield, BarChart3, Brain, FileCheck, Clock, Building2, Users } from "lucide-react";
import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function GradientText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`bg-gradient-to-r from-[#7B68EE] via-[#E040FB] to-[#00B0FF] bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
}

const featureTabs = [
  {
    id: "checklist",
    label: "Checklist IA",
    icon: <FileCheck className="w-5 h-5" />,
    title: "Checklist inteligente por municipio",
    desc: "Ingresás tu proyecto y la IA genera el checklist exacto de documentos que necesitás según el municipio, tipo de permiso y superficie. Sin investigar, sin errores.",
    bullets: ["Requisitos actualizados por municipio", "Documentos pre-llenados automáticamente", "Estimación de tiempos y costos"],
    img: "section-ai-checklist.png",
  },
  {
    id: "errores",
    label: "Detección",
    icon: <Shield className="w-5 h-5" />,
    title: "Detectamos errores antes de presentar",
    desc: "Analizamos tu documentación contra el código de edificación municipal. Te avisamos si algo va a causar un rechazo antes de que pierdas semanas.",
    bullets: ["Validación cruzada de documentos", "Alertas de inconsistencias", "Sugerencias de corrección con IA"],
    img: "section-error-detection.png",
  },
  {
    id: "seguimiento",
    label: "Seguimiento",
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Seguimiento en tiempo real",
    desc: "Dashboard con el estado actualizado de cada trámite. Alertas automáticas de vencimientos y observaciones municipales.",
    bullets: ["Estado actualizado en tiempo real", "Alertas de vencimiento automáticas", "Historial completo de cada trámite"],
    img: "section-tracking.png",
  },
  {
    id: "equipo",
    label: "Equipos",
    icon: <Users className="w-5 h-5" />,
    title: "Hecho para equipos de arquitectura",
    desc: "Gestioná múltiples permisos simultáneamente con tu equipo. Dashboard compartido, roles y permisos por usuario.",
    bullets: ["Múltiples usuarios por cuenta", "Dashboard de proyectos simultáneos", "Reportes mensuales de estado"],
    img: "section-team.png",
  },
];

function SuperAgentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const visorY = useTransform(scrollYProgress, [0, 0.4], [200, -80]);
  const visorOpacity = useTransform(scrollYProgress, [0, 0.25], [0.2, 1]);
  const visorScale = useTransform(scrollYProgress, [0, 0.35], [0.85, 1]);

  const label1Y = useTransform(scrollYProgress, [0.1, 0.45], [60, -20]);
  const label1Opacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const label2Y = useTransform(scrollYProgress, [0.15, 0.5], [80, -10]);
  const label2Opacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const label3Y = useTransform(scrollYProgress, [0.12, 0.47], [70, -15]);
  const label3Opacity = useTransform(scrollYProgress, [0.17, 0.37], [0, 1]);
  const label4Y = useTransform(scrollYProgress, [0.18, 0.52], [90, -5]);
  const label4Opacity = useTransform(scrollYProgress, [0.22, 0.42], [0, 1]);

  return (
    <section id="como-funciona" ref={sectionRef} className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-28 pb-8 text-center">
        <FadeIn>
          <h2 className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em] mb-6">
            Una nueva era,{" "}
            <span className="text-[#86868b]">con Super Agentes.</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link href="/dashboard">
              <button className="bg-[#202020] text-white text-base font-bold rounded-[15px] py-4 px-8 hover:bg-[#333] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                Probar el agente
              </button>
            </Link>
            <button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} className="bg-[#f0f0f0] text-[#202020] text-base font-bold rounded-[15px] py-4 px-8 hover:bg-[#e5e5e5] transition-all hover:scale-[1.02] active:scale-[0.98]">
              Ver más
            </button>
          </div>
        </FadeIn>
      </div>

      <div className="relative w-full max-w-5xl mx-auto px-6 pb-16" style={{ minHeight: "560px" }}>
        <div
          className="absolute inset-x-4 top-0 bottom-0 rounded-[40px]"
          style={{ background: "radial-gradient(ellipse at center bottom, #ffe0d0 0%, #fff5f0 40%, #ffffff 70%)" }}
        />

        <div className="relative flex items-center justify-center pt-20 pb-10">
          <div className="relative w-full max-w-[700px] mx-auto flex items-center justify-center" style={{ minHeight: "360px" }}>
            <motion.div
              style={{ y: visorY, opacity: visorOpacity, scale: visorScale }}
              className="relative z-10"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <div
                  className="w-[300px] sm:w-[380px] h-[150px] sm:h-[190px] rounded-[55px] sm:rounded-[65px] bg-gradient-to-br from-[#7B68EE] via-[#E040FB] to-[#00B0FF] relative overflow-hidden"
                  style={{
                    boxShadow: "0 20px 60px rgba(123,104,238,0.3), 0 8px 20px rgba(224,64,251,0.2), 0 0 80px rgba(123,104,238,0.15)",
                    filter: "drop-shadow(0 4px 30px rgba(123,104,238,0.25))",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" style={{ height: "50%" }} />
                  <div className="absolute top-1/2 -translate-y-[8%] left-1/2 -translate-x-1/2 flex gap-[45px] sm:gap-[58px]">
                    <div className="w-[62px] sm:w-[78px] h-[70px] sm:h-[86px] bg-white rounded-[50%] opacity-90" />
                    <div className="w-[62px] sm:w-[78px] h-[70px] sm:h-[86px] bg-white rounded-[50%] opacity-90" />
                  </div>
                  <span className="absolute top-3.5 left-6 text-white/90 text-[10px] sm:text-[11px] font-semibold tracking-wider hidden sm:block">
                    ⬡ Super Agente
                  </span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: label1Y, opacity: label1Opacity }} className="absolute left-0 sm:left-4 top-[60px] sm:top-[70px] z-20">
              <div className="flex items-center gap-2">
                <p className="text-[11px] sm:text-[13px] font-extrabold tracking-[0.2em] text-[#1d1d1f]/70 font-mono whitespace-nowrap">TRABAJA 24/7</p>
                <div className="w-1.5 h-1.5 rounded-full bg-[#1d1d1f]/30" />
                <div className="w-8 sm:w-14 h-px bg-[#1d1d1f]/20" />
              </div>
            </motion.div>

            <motion.div style={{ y: label2Y, opacity: label2Opacity }} className="absolute left-0 sm:left-4 bottom-[10px] sm:bottom-[20px] z-20">
              <p className="text-[16px] sm:text-[20px] font-black tracking-[0.15em] text-[#1d1d1f]/50 font-mono leading-[1.3]">
                DELEGA<br />CUALQUIER<br />TRÁMITE
              </p>
              <div className="absolute -top-3 right-[-10px]">
                <div className="w-px h-14 bg-[#1d1d1f]/15" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#1d1d1f]/30 -ml-[2px]" />
              </div>
            </motion.div>

            <motion.div style={{ y: label3Y, opacity: label3Opacity }} className="absolute right-0 sm:right-4 top-[20px] sm:top-[25px] z-20">
              <p className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.2em] text-[#1d1d1f]/50 font-mono leading-[1.5] text-right">
                100+ VALIDACIONES<br />MUNICIPALES
              </p>
              <p className="text-[20px] sm:text-[26px] font-black tracking-[0.15em] text-[#1d1d1f]/10 font-mono leading-[1.15] text-right mt-2">
                SUPER<br />AGENTE
              </p>
            </motion.div>

            <motion.div style={{ y: label4Y, opacity: label4Opacity }} className="absolute right-0 sm:right-4 bottom-[10px] sm:bottom-[20px] z-20">
              <div className="flex items-center gap-2">
                <div className="w-8 sm:w-14 h-px bg-[#1d1d1f]/20" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#1d1d1f]/30" />
                <p className="text-[11px] sm:text-[13px] font-extrabold tracking-[0.2em] text-[#1d1d1f]/70 font-mono whitespace-nowrap">MEMORIA INFINITA</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Procesamiento instantáneo",
              desc: "De semanas de investigación a minutos. Los agentes procesan requisitos al instante.",
              gradient: "from-[#7B68EE] to-[#5B48CE]",
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: "Validación automática",
              desc: "Detección de errores y inconsistencias antes de presentar el expediente.",
              gradient: "from-[#E040FB] to-[#AB47BC]",
            },
            {
              icon: <Clock className="w-6 h-6" />,
              title: "Monitoreo continuo",
              desc: "Alertas de vencimientos, cambios de requisitos y actualizaciones municipales.",
              gradient: "from-[#00B0FF] to-[#0091FF]",
            },
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white border border-black/5 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#202020] mb-3">{item.title}</h3>
                <p className="text-[#646464] text-[15px] leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("checklist");

  useEffect(() => {
    document.title = "Smartpermit — Permisos municipales con IA";
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const activeFeature = featureTabs.find((t) => t.id === activeTab) || featureTabs[0];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1d1f] antialiased overflow-x-hidden">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-black/5 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo("hero")}>
            <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-12 transition-all duration-300" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Funcionalidades", id: "features" },
              { label: "Cómo funciona", id: "como-funciona" },
              { label: "Precios", id: "precios" },
              { label: "FAQ", id: "faq" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-[#646464] hover:text-[#202020]" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard">
              <button className={`text-sm font-medium transition-colors ${isScrolled ? "text-[#646464] hover:text-[#202020]" : "text-white/80 hover:text-white"}`}>
                Iniciar sesión
              </button>
            </Link>
            <Link href="/dashboard">
              <button className="bg-[#202020] text-white text-sm font-semibold rounded-[15px] px-5 py-2.5 hover:bg-[#333] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                Empezar gratis
              </button>
            </Link>
          </div>

          <button className={`md:hidden p-2 transition-colors ${isScrolled ? "text-[#202020]" : "text-white"}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-16 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-black/5 flex flex-col p-6 gap-3"
          >
            <button onClick={() => scrollTo("features")} className="text-left py-3 text-base font-medium text-[#646464]">Funcionalidades</button>
            <button onClick={() => scrollTo("como-funciona")} className="text-left py-3 text-base font-medium text-[#646464]">Cómo funciona</button>
            <button onClick={() => scrollTo("precios")} className="text-left py-3 text-base font-medium text-[#646464]">Precios</button>
            <button onClick={() => scrollTo("faq")} className="text-left py-3 text-base font-medium text-[#646464]">FAQ</button>
            <div className="h-px bg-black/5 my-2" />
            <Link href="/dashboard"><button className="w-full bg-[#202020] text-white rounded-[15px] py-3.5 text-base font-semibold">Empezar gratis</button></Link>
          </motion.div>
        )}
      </header>

      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline poster={`${import.meta.env.BASE_URL}hero-poster.jpg`} className="absolute inset-0 w-full h-full object-cover z-0">
          <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-[1]" />

        <div className="relative z-[2] w-full max-w-5xl mx-auto px-6 pt-28 pb-16 flex flex-col lg:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            className="flex-1 text-left lg:max-w-[560px]"
          >
            <h1 className="text-[44px] sm:text-[56px] lg:text-[64px] font-extrabold text-white leading-[1.05] mb-6 tracking-[-0.02em]">
              Cada permiso.{" "}
              <GradientText>Cada municipio.</GradientText>{" "}
              Agentes de IA ilimitados.
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 mb-5">
              <Link href="/dashboard">
                <button className="bg-[#202020] text-white text-base font-bold rounded-[15px] py-4 px-8 hover:bg-[#333] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl">
                  Empezar gratis
                </button>
              </Link>
              <span className="text-white/50 text-sm self-center">
                Gratis para siempre. Sin tarjeta.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="flex-1 max-w-md lg:max-w-[420px]"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7B68EE] to-[#E040FB] flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">IA Company Intelligence</span>
                <ChevronRight className="w-4 h-4 text-white/40 ml-auto" />
              </div>
              {[
                "Generá checklists automáticos por municipio",
                "Detectá errores antes de presentar",
                "Maximizá tu tasa de aprobación",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#7B68EE] shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-black/5">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <p className="text-center text-xs font-semibold tracking-[0.2em] text-[#86868b] uppercase mb-8">
              Confiado por arquitectos y constructoras
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-50">
              {["Estudio Palma", "Constructora Del Este", "Arq. Asociados", "GrupoEdifica"].map((name, i) => (
                <span key={i} className="text-lg font-bold text-[#202020] tracking-tight">{name}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold text-[#202020] leading-[1.05] tracking-[-0.02em] mb-6">
              El <GradientText>40% de los expedientes</GradientText> se presentan con errores.
            </h2>
            <p className="text-lg sm:text-xl text-[#646464] max-w-[600px] mx-auto leading-relaxed">
              Cada rechazo cuesta 2 a 4 semanas de demora, estrés con el cliente y dinero. Smartpermit elimina eso.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-6 bg-[#f5f5f7]">
        <div className="max-w-[1120px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {[
              {
                title: "Checklist inteligente",
                desc: "La IA genera el checklist exacto para tu municipio y tipo de permiso.",
                link: "/dashboard",
                linkText: "Empezar",
                img: "section-ai-checklist.png",
                dark: false,
              },
              {
                title: "Detección de errores",
                desc: "Analizamos tu documentación antes de presentar. Evitá rechazos costosos.",
                link: "/nuevo-permiso",
                linkText: "Ver cómo funciona",
                img: "section-error-detection.png",
                dark: false,
              },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`relative rounded-3xl overflow-hidden group h-[520px] flex flex-col ${card.dark ? "bg-[#1d1d1f]" : "bg-white"}`}>
                  <div className="text-center pt-12 px-8 pb-4 z-10">
                    <h3 className={`text-[28px] sm:text-[32px] font-bold tracking-tight leading-[1.1] mb-3 ${card.dark ? "text-white" : "text-[#202020]"}`}>{card.title}</h3>
                    <p className={`text-[16px] leading-relaxed max-w-[340px] mx-auto mb-3 ${card.dark ? "text-white/50" : "text-[#646464]"}`}>{card.desc}</p>
                    <Link href={card.link}>
                      <button className={`text-sm font-semibold inline-flex items-center gap-1 transition-colors ${card.dark ? "text-[#7B68EE] hover:text-[#9B8AFF]" : "text-[#7B68EE] hover:text-[#5B48CE]"}`}>
                        {card.linkText} <ChevronRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                  <div className="flex-1 relative overflow-hidden">
                    <img src={`${import.meta.env.BASE_URL}${card.img}`} alt={card.title} className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Seguimiento en tiempo real",
                desc: "Dashboard con el estado de cada trámite y alertas automáticas.",
                link: "/seguimiento",
                linkText: "Ver seguimiento",
                img: "section-tracking.png",
                dark: true,
              },
              {
                title: "Hecho para equipos",
                desc: "Gestioná múltiples permisos con tu equipo. Cada hora ahorrada es un proyecto nuevo.",
                link: "",
                linkText: "Ver planes",
                img: "section-team.png",
                dark: false,
              },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.1 + 0.15}>
                <div className={`relative rounded-3xl overflow-hidden group h-[520px] flex flex-col ${card.dark ? "bg-[#1d1d1f]" : "bg-white border border-black/5"}`}>
                  <div className="text-center pt-12 px-8 pb-4 z-10">
                    <h3 className={`text-[28px] sm:text-[32px] font-bold tracking-tight leading-[1.1] mb-3 ${card.dark ? "text-white" : "text-[#202020]"}`}>{card.title}</h3>
                    <p className={`text-[16px] leading-relaxed max-w-[340px] mx-auto mb-3 ${card.dark ? "text-white/50" : "text-[#646464]"}`}>{card.desc}</p>
                    {card.link ? (
                      <Link href={card.link}>
                        <button className={`text-sm font-semibold inline-flex items-center gap-1 transition-colors ${card.dark ? "text-[#7B68EE] hover:text-[#9B8AFF]" : "text-[#7B68EE] hover:text-[#5B48CE]"}`}>
                          {card.linkText} <ChevronRight className="w-4 h-4" />
                        </button>
                      </Link>
                    ) : (
                      <button onClick={() => scrollTo("precios")} className="text-sm font-semibold inline-flex items-center gap-1 transition-colors text-[#7B68EE] hover:text-[#5B48CE]">
                        {card.linkText} <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex-1 relative overflow-hidden">
                    <img src={`${import.meta.env.BASE_URL}${card.img}`} alt={card.title} className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-[#7B68EE] text-sm font-bold tracking-widest uppercase mb-4">Funcionalidades</p>
            <h2 className="text-[36px] sm:text-[44px] lg:text-[52px] font-extrabold text-[#202020] leading-[1.05] tracking-[-0.02em]">
              Todo lo que necesitás,{" "}<GradientText>en un solo lugar.</GradientText>
            </h2>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {featureTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#202020] text-white shadow-lg"
                    : "bg-[#f0f0f0] text-[#646464] hover:bg-[#e5e5e5]"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          >
            <div>
              <h3 className="text-[28px] sm:text-[32px] font-bold text-[#202020] leading-[1.15] mb-4 tracking-tight">
                {activeFeature.title}
              </h3>
              <p className="text-[16px] text-[#646464] leading-relaxed mb-8">
                {activeFeature.desc}
              </p>
              <div className="space-y-4">
                {activeFeature.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7B68EE] to-[#E040FB] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[15px] text-[#202020] font-medium">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-black/5">
              <img
                src={`${import.meta.env.BASE_URL}${activeFeature.img}`}
                alt={activeFeature.title}
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <SuperAgentSection />

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#202020] leading-[1.1] tracking-[-0.02em]">
              De 5 horas a 20 minutos. En 4 pasos.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", icon: <Building2 className="w-5 h-5" />, title: "Ingresás tu proyecto", desc: "Municipio, tipo de permiso y superficie." },
              { num: "02", icon: <Brain className="w-5 h-5" />, title: "La IA analiza", desc: "Checklist exacto para tu caso." },
              { num: "03", icon: <Shield className="w-5 h-5" />, title: "Detectamos errores", desc: "Antes de que presentes." },
              { num: "04", icon: <BarChart3 className="w-5 h-5" />, title: "Seguimiento", desc: "Dashboard y alertas automáticas." },
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7B68EE] to-[#E040FB] flex items-center justify-center text-white mx-auto mb-4">
                    {step.icon}
                  </div>
                  <span className="text-xs font-bold text-[#7B68EE] tracking-widest mb-2 block">{step.num}</span>
                  <h3 className="text-lg font-bold text-[#202020] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#646464]">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="py-24 bg-[#f5f5f7]">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-[#7B68EE] text-sm font-bold tracking-widest uppercase mb-4">Precios</p>
            <h2 className="text-[36px] sm:text-[44px] font-extrabold text-[#202020] leading-[1.05] tracking-[-0.02em] mb-4">
              Simple y transparente.
            </h2>
            <p className="text-lg text-[#646464] max-w-[480px] mx-auto">
              Precio de lanzamiento. Los primeros 20 clientes mantienen ese precio para siempre.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto mb-10">
            {[
              {
                name: "Por permiso",
                subtitle: "Pago único por trámite",
                price: "$29",
                oldPrice: "$59",
                unit: "USD",
                desc: "Para arquitectos con proyectos puntuales",
                features: ["Checklist por municipio", "Formularios pre-llenados", "Detección de errores", "Estimación de tiempos"],
                cta: "Empezar",
                popular: false,
                dark: false,
              },
              {
                name: "Pro",
                subtitle: "Hasta 5 permisos incluidos",
                price: "$79",
                oldPrice: "$149",
                unit: "USD/mes",
                desc: "Para arquitectos activos y estudios",
                features: ["Todo del plan anterior", "Seguimiento en tiempo real", "Historial de proyectos", "Alertas de vencimiento", "Soporte por WhatsApp", "Extra a $19 c/u"],
                cta: "Empezar gratis 30 días",
                popular: true,
                dark: true,
              },
              {
                name: "Constructora",
                subtitle: "Permisos ilimitados",
                price: "$199",
                oldPrice: "$349",
                unit: "USD/mes",
                desc: "Para constructoras y desarrolladoras",
                features: ["Todo del plan Pro", "Permisos ilimitados", "Múltiples usuarios", "Dashboard de equipo", "Reporte mensual", "Onboarding dedicado"],
                cta: "Contactar ventas",
                popular: false,
                dark: false,
              },
            ].map((plan, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`relative rounded-2xl p-8 flex flex-col h-full ${plan.dark ? "bg-[#202020] text-white" : "bg-white border border-black/5"} ${plan.popular ? "ring-2 ring-[#7B68EE] shadow-xl" : ""}`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#7B68EE] to-[#E040FB] text-white text-xs font-bold rounded-full px-4 py-1">
                      Más elegido
                    </span>
                  )}
                  <p className={`text-sm mb-1 ${plan.dark ? "text-white/50" : "text-[#86868b]"}`}>{plan.subtitle}</p>
                  <h3 className={`text-xl font-bold mb-4 ${plan.dark ? "" : "text-[#202020]"}`}>{plan.name}</h3>
                  <div className="mb-4">
                    <span className={`text-[48px] font-extrabold tracking-tight leading-none ${plan.dark ? "" : "text-[#202020]"}`}>{plan.price}</span>
                    <span className={`text-lg line-through ml-2 ${plan.dark ? "text-white/30" : "text-[#86868b]"}`}>{plan.oldPrice}</span>
                    <span className={`text-sm ml-1 ${plan.dark ? "text-white/40" : "text-[#86868b]"}`}>{plan.unit}</span>
                  </div>
                  <p className={`text-sm mb-6 ${plan.dark ? "text-white/50" : "text-[#646464]"}`}>{plan.desc}</p>
                  <div className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 ${plan.dark ? "text-[#7B68EE]" : "text-[#7B68EE]"}`} />
                        <span className={`text-sm ${plan.dark ? "text-white/70" : "text-[#202020]"}`}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button className={`w-full rounded-[15px] py-3.5 text-sm font-bold transition-all hover:scale-[1.02] active:scale-[0.98] ${plan.dark ? "bg-gradient-to-r from-[#7B68EE] to-[#E040FB] text-white shadow-lg" : "bg-[#202020] text-white hover:bg-[#333]"}`}>
                    {plan.cta}
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center">
            <p className="text-sm text-[#86868b]">
              ¿Habilitaciones comerciales? Precio especial: <span className="font-bold text-[#202020]">$39</span> por trámite.
            </p>
          </FadeIn>
        </div>
      </section>

      <section id="faq" className="py-24 bg-white">
        <div className="max-w-[680px] mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-[36px] sm:text-[44px] font-extrabold text-[#202020] leading-[1.1] tracking-[-0.02em]">
              Preguntas frecuentes
            </h2>
          </FadeIn>

          <FadeIn>
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "¿La información municipal está siempre actualizada?", a: "Sí. Tenemos un sistema de alertas que detecta cambios y una red de arquitectos locales que validan los requisitos. Si algo cambia, lo actualizamos antes de que te afecte." },
                { q: "¿Reemplaza al gestor de trámites?", a: "No reemplaza la parte presencial. Lo que eliminamos es todo el trabajo previo: investigar requisitos, armar el expediente, detectar errores. Eso es el 80% del tiempo perdido." },
                { q: "¿Funciona para todos los municipios?", a: "Empezamos con Asunción, Luque y Fernando de la Mora. Cada mes sumamos municipios nuevos. Si necesitás uno específico, escribinos y lo priorizamos." },
                { q: "¿Puedo probarlo antes de pagar?", a: "Sí — el plan Pro tiene 30 días de prueba gratis sin tarjeta de crédito. Si no te convence, no cobramos nada." },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-black/10 py-1">
                  <AccordionTrigger className="text-left text-[17px] font-bold text-[#202020] hover:text-[#7B68EE] hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#646464] text-[15px] leading-[1.7] pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <section className="py-28 bg-[#0D0D0D] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7B68EE]/15 via-transparent to-[#E040FB]/15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7B68EE]/10 rounded-full blur-[100px]" />

        <div className="relative max-w-[680px] mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-[36px] sm:text-[44px] lg:text-[52px] font-extrabold text-white leading-[1.05] tracking-[-0.02em] mb-6">
              Empezá hoy.{" "}<GradientText>Tu próximo permiso sin vueltas.</GradientText>
            </h2>
            <p className="text-lg text-white/40 mb-10 max-w-[400px] mx-auto">
              Gratis por 30 días. Sin tarjeta. Sin compromisos.
            </p>
            <Link href="/dashboard">
              <button className="bg-[#202020] border border-white/10 text-white text-base font-bold rounded-[15px] py-4 px-10 hover:bg-[#333] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl mb-8">
                Empezar gratis
              </button>
            </Link>
            <div>
              <a href="https://wa.me/595981000000" target="_blank" rel="noopener noreferrer" className="text-[#7B68EE] hover:text-[#9B8AFF] transition-colors text-sm font-medium inline-flex items-center gap-1.5">
                ¿Tenés dudas? Escribinos por WhatsApp <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-[#0D0D0D] border-t border-white/5 py-12 text-[#86868b]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div>
              <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-10 mb-4" />
              <p className="text-sm text-white/30">Permisos municipales con IA para Paraguay y LATAM.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Producto</h4>
              <div className="space-y-2.5">
                <button onClick={() => scrollTo("features")} className="block text-sm hover:text-white transition-colors">Funcionalidades</button>
                <button onClick={() => scrollTo("precios")} className="block text-sm hover:text-white transition-colors">Precios</button>
                <button onClick={() => scrollTo("como-funciona")} className="block text-sm hover:text-white transition-colors">Agentes de IA</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Recursos</h4>
              <div className="space-y-2.5">
                <button onClick={() => scrollTo("faq")} className="block text-sm hover:text-white transition-colors">FAQ</button>
                <button className="block text-sm hover:text-white transition-colors">Blog</button>
                <button className="block text-sm hover:text-white transition-colors">Contacto</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
              <div className="space-y-2.5">
                <button className="block text-sm hover:text-white transition-colors">Términos</button>
                <button className="block text-sm hover:text-white transition-colors">Privacidad</button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/20">
            <span>© 2025 Smartpermit. Todos los derechos reservados.</span>
            <span>Hecho en Paraguay</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
