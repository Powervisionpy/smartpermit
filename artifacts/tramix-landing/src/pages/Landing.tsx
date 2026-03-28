import { useState, useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, Menu, X, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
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
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Smartpermit";
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#1d1d1f] antialiased">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[980px] mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo("hero")}>
            <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-14 transition-all duration-300" />
          </div>

          <nav className="hidden md:flex items-center gap-7">
            {[
              { label: "Beneficios", id: "por-que" },
              { label: "Cómo funciona", id: "como-funciona" },
              { label: "Precios", id: "precios" },
              { label: "FAQ", id: "faq" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-normal transition-colors ${
                  isScrolled
                    ? "text-[#1d1d1f]/80 hover:text-[#1d1d1f]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <Link href="/dashboard">
              <button className={`text-sm font-normal transition-colors ${isScrolled ? "text-[#1d1d1f]/80 hover:text-[#1d1d1f]" : "text-white/80 hover:text-white"}`}>
                Iniciar sesión
              </button>
            </Link>
            <Link href="/dashboard">
              <button className={`text-sm font-medium rounded-full px-5 py-2 transition-all ${isScrolled ? "bg-[#0066CC] text-white hover:bg-[#0055B3]" : "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/20"}`}>
                Empezar gratis
              </button>
            </Link>
          </div>

          <button className={`md:hidden p-1 transition-colors ${isScrolled ? "text-[#1d1d1f]" : "text-white"}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-12 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-black/5 flex flex-col p-6 gap-4"
          >
            <button onClick={() => scrollTo("por-que")} className="text-left py-2 text-sm text-[#1d1d1f]/80">Beneficios</button>
            <button onClick={() => scrollTo("como-funciona")} className="text-left py-2 text-sm text-[#1d1d1f]/80">Cómo funciona</button>
            <button onClick={() => scrollTo("precios")} className="text-left py-2 text-sm text-[#1d1d1f]/80">Precios</button>
            <button onClick={() => scrollTo("faq")} className="text-left py-2 text-sm text-[#1d1d1f]/80">FAQ</button>
            <div className="h-px bg-black/5 my-1" />
            <Link href="/dashboard"><button className="text-left py-2 text-sm text-[#0066CC]">Iniciar sesión</button></Link>
            <Link href="/dashboard"><button className="w-full bg-[#0066CC] text-white rounded-full py-3 text-sm font-medium">Empezar gratis</button></Link>
          </motion.div>
        )}
      </header>

      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline poster={`${import.meta.env.BASE_URL}hero-poster.jpg`} className="absolute inset-0 w-full h-full object-cover z-0">
          <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50 z-[1]" />

        <div className="relative z-[2] w-full flex items-center justify-center px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
            className="max-w-[680px] w-full text-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm text-white/50 tracking-wide mb-6"
            >
              Disponible en Paraguay · Próximamente México y Colombia
            </motion.p>
            <h1 className="text-[52px] sm:text-[72px] lg:text-[96px] font-semibold text-white leading-[1.05] mb-8 tracking-[-0.03em]">
              Permisos municipales. Simplificados.
            </h1>
            <p className="text-xl sm:text-2xl text-white/60 mb-12 leading-relaxed max-w-[560px] mx-auto font-light">
              Inteligencia artificial que gestiona tus permisos de construcción de principio a fin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/dashboard">
                <button className="bg-[#0066CC] hover:bg-[#0055B3] text-white rounded-full text-base font-medium py-3.5 px-8 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Empezar gratis
                </button>
              </Link>
              <button
                onClick={() => scrollTo("como-funciona")}
                className="text-[#2997FF] hover:text-[#6CB8FF] text-base font-medium flex items-center gap-1 transition-colors"
              >
                Descubrí cómo funciona <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f5f7]">
        <div className="max-w-[980px] mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x divide-black/10">
              {[
                { value: "200+", label: "Permisos procesados" },
                { value: "94%", label: "Aprobados sin observaciones" },
                { value: "5 hs", label: "Ahorradas por permiso" },
              ].map((stat, i) => (
                <div key={i} className="text-center py-6 md:py-0">
                  <span className="text-[48px] font-semibold text-[#1d1d1f] tracking-tight leading-none">{stat.value}</span>
                  <p className="text-sm text-[#86868b] mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="como-funciona" className="py-4 bg-[#f5f5f7]">
        <div className="max-w-[1120px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <ScaleIn>
              <div className="relative bg-white rounded-3xl overflow-hidden group h-[520px] flex flex-col">
                <div className="text-center pt-12 px-8 pb-6 z-10">
                  <h3 className="text-[32px] font-semibold text-[#1d1d1f] tracking-tight leading-[1.1] mb-3">Checklist inteligente</h3>
                  <p className="text-[17px] text-[#86868b] leading-relaxed max-w-[360px] mx-auto mb-2">
                    La IA genera el checklist exacto para tu municipio y tipo de permiso. Sin investigar.
                  </p>
                  <Link href="/dashboard">
                    <button className="text-[#0066CC] hover:text-[#0055B3] text-base font-medium inline-flex items-center gap-1 transition-colors mt-2">
                      Empezar <ChevronRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}section-ai-checklist.png`}
                    alt="Checklist inteligente con IA"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </ScaleIn>

            <ScaleIn delay={0.1}>
              <div className="relative bg-white rounded-3xl overflow-hidden group h-[520px] flex flex-col">
                <div className="text-center pt-12 px-8 pb-6 z-10">
                  <h3 className="text-[32px] font-semibold text-[#1d1d1f] tracking-tight leading-[1.1] mb-3">Detección de errores</h3>
                  <p className="text-[17px] text-[#86868b] leading-relaxed max-w-[360px] mx-auto mb-2">
                    Analizamos tu documentación antes de presentar. Evitá rechazos costosos.
                  </p>
                  <Link href="/nuevo-permiso">
                    <button className="text-[#0066CC] hover:text-[#0055B3] text-base font-medium inline-flex items-center gap-1 transition-colors mt-2">
                      Ver cómo funciona <ChevronRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}section-error-detection.png`}
                    alt="Detección de errores con IA"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </ScaleIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScaleIn delay={0.15}>
              <div className="relative bg-[#1d1d1f] rounded-3xl overflow-hidden group h-[520px] flex flex-col">
                <div className="text-center pt-12 px-8 pb-6 z-10">
                  <h3 className="text-[32px] font-semibold text-white tracking-tight leading-[1.1] mb-3">Seguimiento en tiempo real</h3>
                  <p className="text-[17px] text-white/50 leading-relaxed max-w-[360px] mx-auto mb-2">
                    Dashboard con el estado de cada trámite. Alertas automáticas de vencimientos.
                  </p>
                  <Link href="/seguimiento">
                    <button className="text-[#2997FF] hover:text-[#6CB8FF] text-base font-medium inline-flex items-center gap-1 transition-colors mt-2">
                      Ver seguimiento <ChevronRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}section-tracking.png`}
                    alt="Seguimiento de trámites"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </ScaleIn>

            <ScaleIn delay={0.2}>
              <div className="relative bg-[#f5f5f7] rounded-3xl overflow-hidden group h-[520px] flex flex-col border border-black/5">
                <div className="text-center pt-12 px-8 pb-6 z-10">
                  <h3 className="text-[32px] font-semibold text-[#1d1d1f] tracking-tight leading-[1.1] mb-3">Hecho para equipos</h3>
                  <p className="text-[17px] text-[#86868b] leading-relaxed max-w-[360px] mx-auto mb-2">
                    Gestioná múltiples permisos con tu equipo. Cada hora ahorrada es un proyecto nuevo.
                  </p>
                  <button onClick={() => scrollTo("precios")} className="text-[#0066CC] hover:text-[#0055B3] text-base font-medium inline-flex items-center gap-1 transition-colors mt-2">
                    Ver planes <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}section-team.png`}
                    alt="Equipos de arquitectura"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      <section id="por-que" className="py-28 bg-white">
        <div className="max-w-[980px] mx-auto px-6">
          <FadeIn className="text-center mb-20">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1] tracking-[-0.025em] mb-6">
              De 5 horas a 20 minutos.<br />En 4 pasos simples.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { num: "01", title: "Ingresás tu proyecto", desc: "Seleccionás municipio, tipo de permiso y superficie." },
              { num: "02", title: "La IA analiza", desc: "Generamos el checklist exacto para tu caso específico." },
              { num: "03", title: "Detectamos errores", desc: "Te avisamos si algo va a causar un rechazo antes de presentar." },
              { num: "04", title: "Seguimiento", desc: "Dashboard con estado actualizado y alertas automáticas." },
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center">
                  <span className="text-[64px] font-semibold text-[#d2d2d7] leading-none tracking-tighter block mb-4">{step.num}</span>
                  <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-sm text-[#86868b] leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="py-28 bg-[#f5f5f7]">
        <div className="max-w-[980px] mx-auto px-6">
          <FadeIn className="text-center mb-6">
            <p className="text-[#0066CC] text-sm font-medium tracking-wide mb-4">Precios</p>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1] tracking-[-0.025em]">
              Simple y transparente.
            </h2>
          </FadeIn>
          <FadeIn className="text-center mb-16">
            <p className="text-lg text-[#86868b] max-w-[480px] mx-auto font-light leading-relaxed">
              Empezá con precio de lanzamiento. Los primeros 20 clientes mantienen ese precio para siempre.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px] mx-auto mb-10">
            <ScaleIn delay={0.05}>
              <div className="bg-white rounded-2xl p-8 flex flex-col h-full border border-black/5">
                <p className="text-sm text-[#86868b] mb-1">Pago único</p>
                <h3 className="text-xl font-semibold text-[#1d1d1f] mb-4">Por permiso</h3>
                <div className="mb-6">
                  <span className="text-[48px] font-semibold text-[#1d1d1f] tracking-tight leading-none">$29</span>
                  <span className="text-lg text-[#86868b] line-through ml-2">$59</span>
                  <span className="text-sm text-[#86868b] ml-1">USD</span>
                </div>
                <p className="text-sm text-[#86868b] mb-6">Para arquitectos con proyectos puntuales</p>
                <div className="space-y-3 flex-1 mb-8">
                  {["Checklist por municipio", "Formularios pre-llenados", "Detección de errores", "Estimación de tiempos"].map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#34C759] shrink-0" />
                      <span className="text-sm text-[#1d1d1f]">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full rounded-full py-3 border border-[#0066CC] text-[#0066CC] text-sm font-medium hover:bg-[#0066CC] hover:text-white transition-all">
                  Empezar
                </button>
              </div>
            </ScaleIn>

            <ScaleIn delay={0.15}>
              <div className="relative bg-[#1d1d1f] rounded-2xl p-8 flex flex-col h-full text-white">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0066CC] text-white text-xs font-medium rounded-full px-4 py-1">
                  Más elegido
                </span>
                <p className="text-sm text-white/50 mb-1 mt-1">Mensual</p>
                <h3 className="text-xl font-semibold mb-4">Pro</h3>
                <div className="mb-6">
                  <span className="text-[48px] font-semibold tracking-tight leading-none">$79</span>
                  <span className="text-lg text-white/40 line-through ml-2">$149</span>
                  <span className="text-sm text-white/50 ml-1">USD/mes</span>
                </div>
                <p className="text-sm text-white/50 mb-6">Hasta 5 permisos incluidos</p>
                <div className="space-y-3 flex-1 mb-8">
                  {["Todo del plan anterior", "Seguimiento en tiempo real", "Historial de proyectos", "Alertas de vencimiento", "Soporte por WhatsApp", "Extra a $19 c/u"].map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#30D158] shrink-0" />
                      <span className="text-sm text-white/80">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full rounded-full py-3 bg-[#0066CC] text-white text-sm font-medium hover:bg-[#0055B3] transition-all">
                  Empezar gratis 30 días
                </button>
              </div>
            </ScaleIn>

            <ScaleIn delay={0.25}>
              <div className="bg-white rounded-2xl p-8 flex flex-col h-full border border-black/5">
                <p className="text-sm text-[#86868b] mb-1">Mensual</p>
                <h3 className="text-xl font-semibold text-[#1d1d1f] mb-4">Constructora</h3>
                <div className="mb-6">
                  <span className="text-[48px] font-semibold text-[#1d1d1f] tracking-tight leading-none">$199</span>
                  <span className="text-lg text-[#86868b] line-through ml-2">$349</span>
                  <span className="text-sm text-[#86868b] ml-1">USD/mes</span>
                </div>
                <p className="text-sm text-[#86868b] mb-6">Permisos ilimitados para equipos</p>
                <div className="space-y-3 flex-1 mb-8">
                  {["Todo del plan Pro", "Permisos ilimitados", "Múltiples usuarios", "Dashboard de equipo", "Reporte mensual", "Onboarding dedicado"].map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#34C759] shrink-0" />
                      <span className="text-sm text-[#1d1d1f]">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full rounded-full py-3 border border-[#0066CC] text-[#0066CC] text-sm font-medium hover:bg-[#0066CC] hover:text-white transition-all">
                  Contactar ventas
                </button>
              </div>
            </ScaleIn>
          </div>

          <FadeIn className="text-center">
            <p className="text-sm text-[#86868b]">
              ¿Habilitaciones comerciales? Precio especial: <span className="font-semibold text-[#1d1d1f]">$39</span> por trámite.
            </p>
          </FadeIn>
        </div>
      </section>

      <section id="faq" className="py-28 bg-white">
        <div className="max-w-[680px] mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-[32px] sm:text-[40px] font-semibold text-[#1d1d1f] leading-[1.1] tracking-[-0.025em]">
              Preguntas frecuentes
            </h2>
          </FadeIn>

          <FadeIn>
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "¿La información municipal está siempre actualizada?",
                  a: "Sí. Tenemos un sistema de alertas que detecta cambios y una red de arquitectos locales que validan los requisitos. Si algo cambia, lo actualizamos antes de que te afecte.",
                },
                {
                  q: "¿Reemplaza al gestor de trámites?",
                  a: "No reemplaza la parte presencial. Lo que eliminamos es todo el trabajo previo: investigar requisitos, armar el expediente, detectar errores. Eso es el 80% del tiempo perdido.",
                },
                {
                  q: "¿Funciona para todos los municipios?",
                  a: "Empezamos con Asunción, Luque y Fernando de la Mora. Cada mes sumamos municipios nuevos. Si necesitás uno específico, escribinos y lo priorizamos.",
                },
                {
                  q: "¿Puedo probarlo antes de pagar?",
                  a: "Sí — el plan Pro tiene 30 días de prueba gratis sin tarjeta de crédito. Si no te convence, no cobramos nada.",
                },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-black/10 py-1">
                  <AccordionTrigger className="text-left text-[17px] font-semibold text-[#1d1d1f] hover:text-[#0066CC] hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#86868b] text-[15px] leading-[1.7] pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <section className="py-28 bg-[#1d1d1f]">
        <div className="max-w-[680px] mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold text-white leading-[1.1] tracking-[-0.025em] mb-6">
              Tu próximo permiso,<br />sin vueltas.
            </h2>
            <p className="text-lg text-white/40 mb-10 max-w-[400px] mx-auto font-light leading-relaxed">
              Gratis por 30 días. Sin tarjeta. Sin compromisos.
            </p>
            <Link href="/dashboard">
              <button className="bg-[#0066CC] hover:bg-[#0055B3] text-white rounded-full text-base font-medium py-3.5 px-10 transition-all hover:scale-[1.02] active:scale-[0.98] mb-8">
                Crear cuenta gratis
              </button>
            </Link>
            <div>
              <a
                href="https://wa.me/595981000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2997FF] hover:text-[#6CB8FF] transition-colors text-sm font-normal inline-flex items-center gap-1.5"
              >
                ¿Tenés dudas? Escribinos por WhatsApp <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-[#1d1d1f] border-t border-white/10 py-10 text-[#86868b]">
        <div className="max-w-[980px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-10" />
            <nav className="flex flex-wrap justify-center gap-6 text-xs">
              <button onClick={() => scrollTo("como-funciona")} className="hover:text-white transition-colors">Cómo funciona</button>
              <button onClick={() => scrollTo("precios")} className="hover:text-white transition-colors">Precios</button>
              <button onClick={() => scrollTo("faq")} className="hover:text-white transition-colors">FAQ</button>
              <button className="hover:text-white transition-colors">Contacto</button>
            </nav>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868b]/60">
            <span>© 2025 Smartpermit. Todos los derechos reservados.</span>
            <span>Hecho en Paraguay</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
