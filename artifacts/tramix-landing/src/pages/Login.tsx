import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Login() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Completá todos los campos");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 800);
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
              Gestioná tus permisos{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B68EE] to-[#00B0FF]">
                de construcción
              </span>{" "}
              con IA
            </h2>
            <p className="text-base text-slate-400 leading-relaxed max-w-sm mb-14">
              Automatizá la preparación de expedientes, controlá documentos y
              presentá ante municipalidades de Paraguay en tiempo récord.
            </p>

            <div className="space-y-5">
              {[
                { step: "1", text: "Subí tus documentos" },
                { step: "2", text: "La IA analiza y valida todo" },
                { step: "3", text: "Presentá ante la municipalidad" },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-sm font-bold text-white/60">
                    {item.step}
                  </div>
                  <span className="text-[15px] text-white/80">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-8 border-t border-white/[0.06]">
            <div className="flex -space-x-2">
              {["MG", "CB", "LF"].map((initials) => (
                <div key={initials} className="w-8 h-8 rounded-full bg-[#2563EB]/30 border-2 border-[#1B2B4B] flex items-center justify-center text-[10px] font-bold text-white/70">
                  {initials}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              <span className="text-white/70 font-medium">+120 profesionales</span> ya usan Smartpermit
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[#FAFBFC]">
        <div className="w-full max-w-[420px]">
          <div className="lg:hidden mb-10 flex justify-center">
            <img
              src={`${import.meta.env.BASE_URL}smartpermit-logo.png`}
              alt="Smartpermit"
              className="h-14"
            />
          </div>

          <div className="mb-8">
            <h1 className="text-[26px] font-bold text-[#1B2B4B] tracking-tight">Bienvenido de vuelta</h1>
            <p className="text-sm text-slate-500 mt-1">Ingresá a tu cuenta para continuar</p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <span className="text-red-500 text-xs font-bold">!</span>
              </div>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[13px] font-medium text-slate-600 mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type="email"
                  placeholder="tu@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11 h-12 rounded-xl border-slate-200 bg-white text-sm focus-visible:ring-[#2563EB] focus-visible:border-[#2563EB]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[13px] font-medium text-slate-600">
                  Contraseña
                </label>
                <a href="#" className="text-xs text-[#2563EB] hover:underline font-medium">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-[0_1px_3px_rgba(37,99,235,0.3)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)] active:scale-[0.99]"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Iniciar sesión
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400">o continuar con</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <button className="mt-4 w-full h-12 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2.5 hover:border-slate-300 active:scale-[0.99]">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Google
          </button>

          <p className="mt-8 text-center text-sm text-slate-500">
            ¿No tenés cuenta?{" "}
            <Link href="/registro" className="text-[#2563EB] font-semibold hover:underline">
              Creá tu cuenta gratis
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
