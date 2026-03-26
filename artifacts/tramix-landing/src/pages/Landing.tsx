import { useState, useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, Clock, XCircle, Map, Menu, X, ArrowRight, Zap, TrendingUp, DollarSign, Cog, BrainCircuit } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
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
    <div className="min-h-screen bg-white font-sans text-foreground">
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-[#E5E7EB] shadow-sm"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("hero")}>
            <span className="font-bold text-xl tracking-tight text-[#1B2B4B]">Smartpermit</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo("por-que")} className="text-sm font-medium text-[#6B7280] hover:text-[#1B2B4B] transition-colors">Por qué Smartpermit</button>
            <button onClick={() => scrollTo("como-funciona")} className="text-sm font-medium text-[#6B7280] hover:text-[#1B2B4B] transition-colors">Cómo funciona</button>
            <button onClick={() => scrollTo("precios")} className="text-sm font-medium text-[#6B7280] hover:text-[#1B2B4B] transition-colors">Precios</button>
            <button onClick={() => scrollTo("faq")} className="text-sm font-medium text-[#6B7280] hover:text-[#1B2B4B] transition-colors">FAQ</button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard"><Button variant="ghost" className="font-medium text-[#1B2B4B]">Iniciar sesión</Button></Link>
            <Link href="/dashboard"><Button className="rounded-lg font-semibold bg-[#1B2B4B] text-white hover:bg-[#1B2B4B]/90">Empezar gratis</Button></Link>
          </div>

          <button className="md:hidden p-2 text-[#1B2B4B]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-[#E5E7EB] shadow-lg flex flex-col p-4 gap-4">
            <button onClick={() => scrollTo("como-funciona")} className="text-left py-2 font-medium text-[#6B7280]">Cómo funciona</button>
            <button onClick={() => scrollTo("precios")} className="text-left py-2 font-medium text-[#6B7280]">Precios</button>
            <button onClick={() => scrollTo("faq")} className="text-left py-2 font-medium text-[#6B7280]">FAQ</button>
            <div className="h-px bg-[#E5E7EB] my-2" />
            <Button variant="ghost" className="w-full justify-start text-[#1B2B4B]">Iniciar sesión</Button>
            <Button className="w-full bg-[#1B2B4B] text-white">Empezar gratis</Button>
          </div>
        )}
      </header>

      <section id="hero" className="pt-20 lg:pt-0 min-h-screen flex flex-col lg:flex-row items-center lg:items-stretch">
        <div className="w-full h-[240px] p-4 pb-0 lg:hidden block">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg">
            <video autoPlay loop muted playsInline poster={`${import.meta.env.BASE_URL}hero-poster.jpg`} className="absolute inset-0 w-full h-full object-cover">
              <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
            </video>
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(27, 43, 75, 0.15)" }} />
          </div>
        </div>

        <div className="hidden lg:block w-1/2 p-6 pr-0 h-screen sticky top-0 py-6">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
            <video autoPlay loop muted playsInline poster={`${import.meta.env.BASE_URL}hero-poster.jpg`} className="absolute inset-0 w-full h-full object-cover">
              <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
            </video>
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(27, 43, 75, 0.15)" }} />
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-20">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl w-full"
          >
            <Badge className="bg-[#1B2B4B] text-white rounded-full px-4 py-1.5 mb-4 hover:bg-[#1B2B4B] whitespace-normal text-center h-auto leading-relaxed text-xs">
              Disponible en Paraguay · Próximamente México y Colombia
            </Badge>
            <p className="text-sm font-medium text-[#2563EB] tracking-wide uppercase mb-4">La forma inteligente de gestionar permisos municipales</p>
            <h1 className="text-4xl sm:text-[44px] lg:text-[52px] font-bold text-[#1B2B4B] leading-[1.1] mb-6 tracking-tight">
              Permisos municipales sin vueltas. Con inteligencia artificial.
            </h1>
            <p className="text-lg text-[#6B7280] mb-10 leading-relaxed max-w-[480px]">
              Generamos el checklist exacto para tu municipio, detectamos errores antes de presentar y hacemos seguimiento de tus trámites en tiempo real. Lo que hoy te lleva 5 horas, con nosotros son 20 minutos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/dashboard">
                <Button className="rounded-lg text-base py-3 px-6 h-auto font-semibold bg-[#1B2B4B] text-white hover:bg-[#1B2B4B]/90">
                  Empezar gratis
                </Button>
              </Link>
              <Button
                variant="outline"
                className="rounded-lg text-base py-3 px-6 h-auto font-semibold bg-white border-[#1B2B4B] text-[#1B2B4B] hover:bg-gray-50"
                onClick={() => scrollTo("como-funciona")}
              >
                Ver cómo funciona
              </Button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#6B7280]">
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#2563EB]" /> Sin tarjeta de crédito</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#2563EB]" /> Setup en 5 minutos</span>
              <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#2563EB]" /> Datos municipales verificados</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] py-8 border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-center text-sm font-medium text-[#6B7280] mb-8">
              Usado por arquitectos y constructoras en Paraguay
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-[#1B2B4B] mb-1">200+</span>
                <span className="text-sm text-[#6B7280]">Permisos procesados</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-[#1B2B4B] mb-1">94%</span>
                <span className="text-sm text-[#6B7280]">Sin rechazo en primera presentación</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-[#1B2B4B] mb-1">5 hs</span>
                <span className="text-sm text-[#6B7280]">Ahorradas por permiso en promedio</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="problema" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#2563EB] font-bold tracking-widest text-sm uppercase mb-4 block">El Problema</span>
            <h2 className="text-3xl md:text-[40px] font-bold text-[#1B2B4B] leading-tight mb-6">
              El proceso de permisos es un caos que nadie resolvió
            </h2>
            <p className="text-lg text-[#6B7280]">
              Los arquitectos pierden semanas en burocracia que podría automatizarse.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <Card className="p-6 h-full rounded-xl border border-[#E5E7EB] bg-white shadow-none">
                <Clock className="w-7 h-7 text-[#2563EB] mb-4" />
                <h3 className="text-lg font-bold text-[#1B2B4B] mb-3">5 a 15 horas perdidas</h3>
                <p className="text-[#6B7280] leading-relaxed text-[15px]">
                  Cada permiso consume horas investigando qué documentos necesitás, completando formularios a mano y haciendo seguimiento por teléfono.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Card className="p-6 h-full rounded-xl border border-[#E5E7EB] bg-white shadow-none">
                <XCircle className="w-7 h-7 text-[#2563EB] mb-4" />
                <h3 className="text-lg font-bold text-[#1B2B4B] mb-3">Rechazos evitables</h3>
                <p className="text-[#6B7280] leading-relaxed text-[15px]">
                  El 40% de los expedientes se presentan con errores. Cada rechazo cuesta 2 a 4 semanas de demora y estrés con el cliente.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.3}>
              <Card className="p-6 h-full rounded-xl border border-[#E5E7EB] bg-white shadow-none">
                <Map className="w-7 h-7 text-[#2563EB] mb-4" />
                <h3 className="text-lg font-bold text-[#1B2B4B] mb-3">Cada municipio es diferente</h3>
                <p className="text-[#6B7280] leading-relaxed text-[15px]">
                  Los requisitos cambian por municipio, por tipo de permiso y sin aviso. Mantenerse actualizado es imposible sin una herramienta dedicada.
                </p>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <span className="text-[#2563EB] font-bold tracking-widest text-sm uppercase mb-4 block">Cómo Funciona</span>
            <h2 className="text-3xl md:text-[40px] font-bold text-[#1B2B4B] leading-tight">
              De 5 horas a 20 minutos. En 4 pasos simples.
            </h2>
          </FadeIn>

          <div className="relative border-l-2 border-dashed border-[#E5E7EB] ml-4 md:ml-8 pl-8 md:pl-14 space-y-12">
            {[
              {
                title: "Ingresás tu proyecto",
                desc: "Seleccionás el municipio, el tipo de permiso y la superficie. Podés subir tu anteproyecto en PDF si ya lo tenés.",
              },
              {
                title: "La IA analiza los requisitos",
                desc: "Consultamos nuestra base de datos municipal actualizada y generamos el checklist exacto para tu caso específico. No información genérica — lo que necesitás vos, para ese municipio, para ese permiso.",
              },
              {
                title: "Detectamos errores antes de presentar",
                desc: "Analizamos tu proyecto contra el código de edificación municipal. Te avisamos si algo va a causar un rechazo antes de que pierdas semanas esperando.",
              },
              {
                title: "Seguimiento en tiempo real",
                desc: "Una vez presentado, el dashboard muestra el estado actualizado de cada trámite. Alertas automáticas si falta algo o vence un plazo.",
              },
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative">
                <div className="absolute -left-[45px] md:-left-[73px] top-0 w-8 h-8 rounded-full bg-[#1B2B4B] text-white flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold text-[#1B2B4B] mb-2">{step.title}</h3>
                <p className="text-[#6B7280] text-[15px] leading-relaxed">{step.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="por-que" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#2563EB] font-bold tracking-widest text-sm uppercase mb-4 block">¿Por Qué Smartpermit?</span>
            <h2 className="text-3xl md:text-[40px] font-bold text-[#1B2B4B] leading-tight mb-6">
              Flujos de trabajo más rápidos, mejores resultados.
            </h2>
            <p className="text-lg text-[#6B7280]">
              Potencie sus operaciones con agentes de IA que automatizan lo tedioso y liberan su equipo para lo que realmente importa.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-7 h-7" />,
                title: "Acelerar los plazos del proyecto",
                desc: "Reduzca semanas de gestión burocrática a minutos. Nuestros agentes de IA procesan requisitos, completan formularios y verifican documentación al instante.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: <TrendingUp className="w-7 h-7" />,
                title: "Incrementar los ingresos y la rentabilidad",
                desc: "Gestione más permisos simultáneamente sin aumentar personal. Cada hora ahorrada en burocracia es una hora invertida en nuevos proyectos.",
                gradient: "from-emerald-500 to-emerald-600",
              },
              {
                icon: <DollarSign className="w-7 h-7" />,
                title: "Menores gastos generales operativos",
                desc: "Elimine la duplicación de esfuerzos, los rechazos costosos y el seguimiento manual. Reduzca sus costos operativos hasta en un 60%.",
                gradient: "from-amber-500 to-orange-500",
              },
              {
                icon: <BrainCircuit className="w-7 h-7" />,
                title: "Potencie sus operaciones con agentes de IA",
                desc: "Agentes inteligentes que aprenden de cada trámite, anticipan problemas y optimizan el flujo de trabajo de su equipo de forma continua.",
                gradient: "from-violet-500 to-purple-600",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="p-6 h-full rounded-xl border border-[#E5E7EB] bg-white shadow-none hover:shadow-md transition-shadow group">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white mb-5 group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#1B2B4B] mb-3">{item.title}</h3>
                  <p className="text-[#6B7280] leading-relaxed text-[15px]">{item.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#2563EB] font-bold tracking-widest text-sm uppercase mb-4 block">Precios</span>
            <h2 className="text-3xl md:text-[40px] font-bold text-[#1B2B4B] leading-tight mb-6">
              Simple y transparente. Sin sorpresas.
            </h2>
            <p className="text-lg text-[#6B7280]">
              Empezá con precio de lanzamiento. Los primeros 20 clientes mantienen ese precio para siempre.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            <FadeIn delay={0.1}>
              <Card className="p-8 rounded-xl border border-[#E5E7EB] bg-white shadow-none flex flex-col h-full">
                <h3 className="text-xl font-bold text-[#1B2B4B] mb-1">Por permiso</h3>
                <p className="text-sm text-[#6B7280] mb-1">pago único por trámite</p>
                <p className="text-sm text-[#6B7280] mb-6">Para arquitectos con proyectos puntuales</p>
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#1B2B4B]">$29</span>
                  <span className="text-lg text-[#6B7280] line-through">$59</span>
                  <span className="text-sm text-[#6B7280]">USD</span>
                </div>
                <div className="space-y-3 flex-1 mb-8">
                  {[
                    "Checklist personalizado por municipio",
                    "Formularios pre-llenados",
                    "Detección de errores",
                    "Estimación de tiempos y costos",
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#1B2B4B]">{f}</span>
                    </div>
                  ))}
                  {["Seguimiento del trámite", "Historial de proyectos"].map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 opacity-40">
                      <X className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#6B7280]">{f}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full rounded-lg h-12 border-[#1B2B4B] text-[#1B2B4B] hover:bg-gray-50">
                  Empezar
                </Button>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2} className="relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white hover:bg-[#2563EB] rounded-full px-4 py-1 z-10 text-xs">
                Más elegido
              </Badge>
              <Card className="p-8 rounded-xl border-2 border-[#2563EB] bg-white shadow-lg flex flex-col h-full">
                <h3 className="text-xl font-bold text-[#1B2B4B] mb-1 mt-2">Pro</h3>
                <p className="text-sm text-[#6B7280] mb-1">por mes · hasta 5 permisos incluidos</p>
                <p className="text-sm text-[#6B7280] mb-6">Para arquitectos activos y estudios</p>
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#1B2B4B]">$79</span>
                  <span className="text-lg text-[#6B7280] line-through">$149</span>
                  <span className="text-sm text-[#6B7280]">USD/mes</span>
                </div>
                <div className="space-y-3 flex-1 mb-8">
                  {[
                    "Todo lo del plan por permiso",
                    "Seguimiento en tiempo real",
                    "Historial de todos tus proyectos",
                    "Alertas de vencimiento automáticas",
                    "Soporte por WhatsApp",
                    "Permisos extra a $19 c/u",
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#1B2B4B]">{f}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full rounded-lg h-12 bg-[#1B2B4B] text-white hover:bg-[#1B2B4B]/90 font-semibold">
                  Empezar gratis 30 días
                </Button>
              </Card>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Card className="p-8 rounded-xl border border-[#E5E7EB] bg-white shadow-none flex flex-col h-full">
                <h3 className="text-xl font-bold text-[#1B2B4B] mb-1">Constructora</h3>
                <p className="text-sm text-[#6B7280] mb-1">por mes · permisos ilimitados</p>
                <p className="text-sm text-[#6B7280] mb-6">Para constructoras y desarrolladoras</p>
                <div className="mb-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#1B2B4B]">$199</span>
                  <span className="text-lg text-[#6B7280] line-through">$349</span>
                  <span className="text-sm text-[#6B7280]">USD/mes</span>
                </div>
                <div className="space-y-3 flex-1 mb-8">
                  {[
                    "Todo lo del plan Pro",
                    "Permisos ilimitados",
                    "Múltiples usuarios del equipo",
                    "Dashboard de proyectos simultáneos",
                    "Reporte mensual de estado",
                    "Onboarding personalizado",
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#1B2B4B]">{f}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full rounded-lg h-12 border-[#1B2B4B] text-[#1B2B4B] hover:bg-gray-50">
                  Hablar con el equipo
                </Button>
              </Card>
            </FadeIn>
          </div>

          <FadeIn delay={0.4} className="text-center">
            <p className="text-[#6B7280] text-sm">
              ¿Necesitás habilitaciones comerciales? Precio especial: <span className="font-bold text-[#1B2B4B]">$39</span> por trámite. Consultanos.
            </p>
          </FadeIn>
        </div>
      </section>

      <section id="faq" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-[40px] font-bold text-[#1B2B4B] leading-tight">
              Preguntas frecuentes
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                {
                  q: "¿La información de los municipios está siempre actualizada?",
                  a: "Sí. Tenemos un sistema de alertas que detecta cambios en las webs municipales y una red de arquitectos locales que validan los requisitos. Si algo cambia, lo actualizamos antes de que te afecte.",
                },
                {
                  q: "¿Reemplaza al gestor de trámites?",
                  a: "No reemplaza la parte presencial — el arquitecto sigue yendo a la municipalidad. Lo que eliminamos es todo el trabajo previo: investigar requisitos, armar el expediente, detectar errores. Eso es el 80% del tiempo perdido.",
                },
                {
                  q: "¿Funciona para todos los municipios de Paraguay?",
                  a: "Empezamos con Asunción, Luque y Fernando de la Mora. Cada mes sumamos municipios nuevos. Si necesitás un municipio específico, escribinos y lo priorizamos.",
                },
                {
                  q: "¿Puedo probarlo antes de pagar?",
                  a: "Sí — el plan Pro tiene 30 días de prueba gratis sin tarjeta de crédito. Si no te convence, no cobramos nada.",
                },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border border-[#E5E7EB] px-6">
                  <AccordionTrigger className="text-left text-base font-semibold text-[#1B2B4B] hover:text-[#2563EB] hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#6B7280] text-[15px] leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-[#1B2B4B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-[40px] font-bold text-white leading-tight mb-6">
              Empezá hoy. Tu próximo permiso sin vueltas.
            </h2>
            <p className="text-lg text-[#9CA3AF] mb-10 max-w-2xl mx-auto">
              Gratis por 30 días. Sin tarjeta. Sin compromisos.
            </p>
            <Button className="bg-white text-[#1B2B4B] hover:bg-white/90 rounded-lg text-lg py-4 px-10 h-auto font-bold mb-8">
              Crear cuenta gratis
            </Button>
            <div>
              <a
                href="https://wa.me/595981000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#60A5FA] hover:text-white transition-colors text-base font-medium inline-flex items-center gap-2"
              >
                ¿Tenés dudas? Escribinos por WhatsApp <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-[#111827] py-12 text-[#6B7280]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center border-b border-white/10 pb-8 mb-8">
            <div className="flex flex-col items-center md:items-start">
              <span className="font-bold text-lg text-white">Smartpermit</span>
              <p className="text-sm mt-1">Permisos municipales con IA</p>
            </div>

            <div className="flex justify-center flex-wrap gap-6 text-sm">
              <button onClick={() => scrollTo("como-funciona")} className="hover:text-white transition-colors">Cómo funciona</button>
              <button onClick={() => scrollTo("precios")} className="hover:text-white transition-colors">Precios</button>
              <button onClick={() => scrollTo("faq")} className="hover:text-white transition-colors">Preguntas frecuentes</button>
              <button className="hover:text-white transition-colors">Contacto</button>
            </div>

            <div className="flex justify-center md:justify-end text-sm">
              <span>Hecho en Paraguay 🇵🇾 · 2025</span>
            </div>
          </div>

          <div className="text-center text-sm opacity-70">
            © 2025 Smartpermit. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
