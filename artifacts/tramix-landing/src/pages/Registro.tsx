import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone, ArrowRight, Check, BrainCircuit, BarChart3, ShieldCheck, Quote } from "lucide-react";
import { Input } from "@/components/ui/input";

const features = [
  {
    icon: BrainCircuit,
    title: "Análisis de documentos con IA",
    desc: "Detectá errores antes de presentar",
  },
  {
    icon: BarChart3,
    title: "Seguimiento en tiempo real",
    desc: "Sabé en qué estado está cada trámite",
  },
  {
    icon: ShieldCheck,
    title: "Base regulatoria actualizada",
    desc: "Requisitos al día por municipalidad",
  },
];

const userTypes = [
  { value: "arquitecto", label: "Arquitecto independiente" },
  { value: "estudio", label: "Estudio de arquitectura" },
  { value: "constructora", label: "Constructora" },
  { value: "gestor", label: "Gestor de trámites" },
];

export default function Registro() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
    tipoUsuario: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [accepted, setAccepted] = useState(false);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const passwordStrength = () => {
    const p = form.password;
    if (!p) return { level: 0, label: "", color: "" };
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { level: 1, label: "Débil", color: "bg-red-400" };
    if (score === 2) return { level: 2, label: "Regular", color: "bg-amber-400" };
    if (score === 3) return { level: 3, label: "Buena", color: "bg-emerald-400" };
    return { level: 4, label: "Fuerte", color: "bg-emerald-500" };
  };

  const strength = passwordStrength();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.nombre || !form.email || !form.tipoUsuario || !form.password || !form.confirmPassword) {
      setError("Completá todos los campos obligatorios");
      return;
    }
    if (form.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (!accepted) {
      setError("Debés aceptar los términos y condiciones");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] shrink-0 bg-[#1B2B4B] relative overflow-hidden flex-col">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-[#2563EB]/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-[#7B68EE]/15 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 flex flex-col h-full px-12 xl:px-14 py-10">
          <img
            src={`${import.meta.env.BASE_URL}smartpermit-logo.png`}
            alt="Smartpermit"
            className="h-16 w-auto object-contain self-start drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
          />

          <div className="flex-1 flex flex-col justify-center -mt-8">
            <p className="text-[#7B68EE] text-sm font-semibold tracking-wide uppercase mb-4">
              Plataforma inteligente
            </p>
            <h2 className="text-[32px] xl:text-4xl font-bold leading-[1.2] text-white mb-5">
              Empezá a gestionar{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B68EE] to-[#00B0FF]">
                permisos de construcción
              </span>{" "}
              hoy mismo
            </h2>
            <p className="text-base text-slate-400 leading-relaxed max-w-sm mb-12">
              Creá tu cuenta gratis y optimizá el proceso de permisos en Paraguay.
            </p>

            <div className="space-y-6">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-[#7B68EE]" />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-white">{f.title}</p>
                    <p className="text-sm text-slate-400 mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.06]">
            <div className="relative bg-white/[0.04] rounded-2xl p-5 border border-white/[0.06]">
              <Quote className="w-5 h-5 text-[#7B68EE]/40 mb-3" />
              <p className="text-[13px] text-white/80 leading-relaxed italic">
                "Antes tardábamos 3 semanas en armar un expediente. Con Smartpermit lo hacemos en 2 días y sin errores."
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B68EE] to-[#2563EB] flex items-center justify-center text-[11px] font-bold text-white">
                  CR
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Arq. Carlos Ramírez</p>
                  <p className="text-[11px] text-slate-400">Estudio Ramírez & Asoc. · Asunción</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-10 bg-[#FAFBFC]">
        <div className="w-full max-w-[440px]">
          <div className="lg:hidden mb-8 flex justify-center">
            <img
              src={`${import.meta.env.BASE_URL}smartpermit-logo.png`}
              alt="Smartpermit"
              className="h-14"
            />
          </div>

          <div className="mb-7">
            <h1 className="text-[26px] font-bold text-[#1B2B4B] tracking-tight">Creá tu cuenta</h1>
            <p className="text-sm text-slate-500 mt-1">Completá tus datos para comenzar</p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <span className="text-red-500 text-xs font-bold">!</span>
              </div>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Nombre completo <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type="text"
                  placeholder="Ej: María González"
                  value={form.nombre}
                  onChange={(e) => update("nombre", e.target.value)}
                  className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Correo electrónico <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type="email"
                  placeholder="tu@empresa.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                />
              </div>
            </div>

            <fieldset>
              <legend className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Tipo de usuario <span className="text-red-400">*</span>
              </legend>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-required="true">
                {userTypes.map((t) => (
                  <label
                    key={t.value}
                    className={`h-11 rounded-xl border text-sm font-medium transition-all flex items-center justify-center cursor-pointer ${
                      form.tipoUsuario === t.value
                        ? "border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB] ring-1 ring-[#2563EB]/20"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tipoUsuario"
                      value={t.value}
                      checked={form.tipoUsuario === t.value}
                      onChange={() => update("tipoUsuario", t.value)}
                      className="sr-only"
                    />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-slate-600 mb-1.5">Teléfono</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                  <Input
                    type="tel"
                    placeholder="+595 9XX"
                    value={form.telefono}
                    onChange={(e) => update("telefono", e.target.value)}
                    className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-slate-600 mb-1.5">Empresa</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Nombre"
                    value={form.empresa}
                    onChange={(e) => update("empresa", e.target.value)}
                    className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Contraseña <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 8 caracteres"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  className="pl-11 pr-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div className="flex-1 flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength.level ? strength.color : "bg-slate-100"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">{strength.label}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Confirmar contraseña <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Repetí tu contraseña"
                  value={form.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                />
                {form.confirmPassword && form.password === form.confirmPassword && (
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Check className="w-3 h-3 text-emerald-600" />
                  </div>
                )}
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span className="text-xs text-slate-500 leading-relaxed">
                Acepto los{" "}
                <a href="#" className="text-[#2563EB] hover:underline font-medium">términos y condiciones</a>
                {" "}y la{" "}
                <a href="#" className="text-[#2563EB] hover:underline font-medium">política de privacidad</a>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-[0_1px_3px_rgba(37,99,235,0.3)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)] active:scale-[0.99]"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Crear cuenta
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            ¿Ya tenés cuenta?{" "}
            <Link href="/login" className="text-[#2563EB] font-semibold hover:underline">
              Iniciá sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
