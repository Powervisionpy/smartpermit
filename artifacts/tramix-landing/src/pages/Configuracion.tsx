import { useState } from "react";
import {
  User,
  Building2,
  Bell,
  Shield,
  CreditCard,
  Users,
  Mail,
  Phone,
  MapPin,
  Camera,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Save,
  LogOut,
  X,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";

type Tab = "perfil" | "empresa" | "notificaciones" | "seguridad" | "plan" | "equipo";

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "perfil", label: "Mi Perfil", icon: <User className="w-4 h-4" /> },
  { id: "empresa", label: "Empresa", icon: <Building2 className="w-4 h-4" /> },
  { id: "notificaciones", label: "Notificaciones", icon: <Bell className="w-4 h-4" /> },
  { id: "seguridad", label: "Seguridad", icon: <Shield className="w-4 h-4" /> },
  { id: "plan", label: "Plan y Facturación", icon: <CreditCard className="w-4 h-4" /> },
  { id: "equipo", label: "Equipo", icon: <Users className="w-4 h-4" /> },
];

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
        enabled ? "bg-[#2563EB]" : "bg-slate-200"
      )}
    >
      <span className={cn(
        "inline-block h-4 w-4 rounded-full bg-white transition-transform shadow-sm",
        enabled ? "translate-x-6" : "translate-x-1"
      )} />
    </button>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-sm font-bold text-[#1B2B4B]">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function InputField({ label, value, type = "text", placeholder, icon, disabled }: {
  label: string; value: string; type?: string; placeholder?: string; icon?: React.ReactNode; disabled?: boolean;
}) {
  const [val, setVal] = useState(value);
  return (
    <div>
      <label className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input
          type={type}
          value={val}
          onChange={e => setVal(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#1B2B4B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors",
            icon && "pl-10",
            disabled && "bg-slate-50 text-slate-400 cursor-not-allowed"
          )}
        />
      </div>
    </div>
  );
}

function PerfilTab() {
  const [toastVisible, setToastVisible] = useState(false);

  const handleSave = () => {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Información personal">
        <div className="flex items-start gap-6 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-[#1B2B4B] flex items-center justify-center text-white text-xl font-bold">
              MG
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-md hover:bg-[#1d4ed8] transition-colors">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1 pt-2">
            <p className="text-sm font-semibold text-[#1B2B4B]">Arq. María González</p>
            <p className="text-xs text-slate-500 mt-0.5">Premium Plan · Miembro desde Mar 2025</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Nombre completo" value="María González" icon={<User className="w-4 h-4" />} />
          <InputField label="Email" value="maria@gonzalezarq.com.py" type="email" icon={<Mail className="w-4 h-4" />} />
          <InputField label="Teléfono" value="+595 981 234 567" icon={<Phone className="w-4 h-4" />} />
          <InputField label="Empresa" value="González Arquitectura S.A." icon={<Building2 className="w-4 h-4" />} />
        </div>
      </SectionCard>

      <div className="flex justify-end">
        <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] transition-colors">
          <Save className="w-4 h-4" />Guardar cambios
        </button>
      </div>

      {toastVisible && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1B2B4B] text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />Cambios guardados
        </div>
      )}
    </div>
  );
}

const allMunicipios = [
  "Asunción", "Luque", "San Lorenzo", "Fernando de la Mora", "Lambaré",
  "Capiatá", "Mariano Roque Alonso", "Ñemby", "Villa Elisa", "Limpio",
  "San Antonio", "Itauguá", "Areguá", "Ypacaraí", "Guarambaré",
];

function EmpresaTab() {
  const [municipios, setMunicipios] = useState(["Asunción", "Luque", "San Lorenzo", "Fernando de la Mora", "Lambaré"]);
  const [showAdd, setShowAdd] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);

  const available = allMunicipios.filter(m => !municipios.includes(m));

  const handleRemove = (m: string) => {
    setMunicipios(prev => prev.filter(x => x !== m));
    setConfirmRemove(null);
  };

  const handleAdd = (m: string) => {
    setMunicipios(prev => [...prev, m].sort((a, b) => a.localeCompare(b)));
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Datos del estudio">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Nombre del estudio" value="González Arquitectos" icon={<Building2 className="w-4 h-4" />} />
          <InputField label="RUC" value="80012345-6" />
          <InputField label="Dirección" value="Av. España 1234, Asunción" icon={<MapPin className="w-4 h-4" />} />
          <InputField label="Teléfono del estudio" value="+595 21 456 789" icon={<Phone className="w-4 h-4" />} />
          <InputField label="Email del estudio" value="contacto@gonzalezarq.com.py" type="email" icon={<Mail className="w-4 h-4" />} />
          <InputField label="Sitio web" value="www.gonzalezarq.com.py" />
        </div>
      </SectionCard>

      <SectionCard title="Municipios habilitados">
        <p className="text-xs text-slate-500 -mt-1 mb-3">Municipios donde tu empresa opera. La base regulatoria se actualiza automáticamente para cada uno.</p>
        <div className="flex flex-wrap gap-2">
          {municipios.map(m => (
            <span key={m} className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/20 transition-colors">
              <MapPin className="w-3 h-3" />
              {m}
              {confirmRemove === m ? (
                <span className="inline-flex items-center gap-1 ml-1">
                  <button onClick={() => handleRemove(m)} className="text-[10px] font-semibold text-red-600 hover:text-red-700 bg-red-50 rounded px-1.5 py-0.5">Sí</button>
                  <button onClick={() => setConfirmRemove(null)} className="text-[10px] font-semibold text-slate-500 hover:text-slate-700 bg-slate-100 rounded px-1.5 py-0.5">No</button>
                </span>
              ) : (
                <button
                  onClick={() => setConfirmRemove(m)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-[#2563EB]/60 hover:text-red-500 ml-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </span>
          ))}
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-slate-500 border border-dashed border-slate-300 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
          >
            <Plus className="w-3 h-3" />
            Agregar municipio
          </button>
        </div>
        {showAdd && available.length > 0 && (
          <div className="mt-3 p-3 rounded-lg border border-slate-200 bg-slate-50">
            <p className="text-[11px] font-medium text-slate-500 mb-2">Seleccioná un municipio para agregar:</p>
            <div className="flex flex-wrap gap-1.5">
              {available.map(m => (
                <button
                  key={m}
                  onClick={() => handleAdd(m)}
                  className="px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#2563EB]/5 transition-colors"
                >
                  + {m}
                </button>
              ))}
            </div>
          </div>
        )}
        {showAdd && available.length === 0 && (
          <p className="mt-3 text-xs text-slate-400">Todos los municipios disponibles ya están agregados.</p>
        )}
        <p className="text-[11px] text-slate-400 mt-3">{municipios.length} municipio{municipios.length !== 1 ? "s" : ""} habilitado{municipios.length !== 1 ? "s" : ""}</p>
      </SectionCard>
    </div>
  );
}

function NotificacionesTab() {
  const [emailNuevoAnalisis, setEmailNuevoAnalisis] = useState(true);
  const [emailVencimiento, setEmailVencimiento] = useState(true);
  const [emailObservacion, setEmailObservacion] = useState(true);
  const [emailResumen, setEmailResumen] = useState(false);
  const [pushNuevoAnalisis, setPushNuevoAnalisis] = useState(true);
  const [pushVencimiento, setPushVencimiento] = useState(true);
  const [pushObservacion, setPushObservacion] = useState(false);
  const [pushCambioRegulatorio, setPushCambioRegulatorio] = useState(true);

  const notifRows = [
    { label: "Análisis completado", desc: "Cuando la IA termina de analizar un expediente", email: emailNuevoAnalisis, setEmail: setEmailNuevoAnalisis, push: pushNuevoAnalisis, setPush: setPushNuevoAnalisis },
    { label: "Documento por vencer", desc: "Alertas de certificados próximos a expirar", email: emailVencimiento, setEmail: setEmailVencimiento, push: pushVencimiento, setPush: setPushVencimiento },
    { label: "Observación municipal", desc: "Cuando un trámite recibe observaciones", email: emailObservacion, setEmail: setEmailObservacion, push: pushObservacion, setPush: setPushObservacion },
    { label: "Cambio regulatorio", desc: "Actualizaciones en normativa municipal", email: emailResumen, setEmail: setEmailResumen, push: pushCambioRegulatorio, setPush: setPushCambioRegulatorio },
  ];

  return (
    <SectionCard title="Preferencias de notificación">
      <div className="space-y-0 divide-y divide-slate-100">
        <div className="flex items-center gap-4 pb-3 mb-1">
          <div className="flex-1" />
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider w-16 text-center">Email</span>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider w-16 text-center">Push</span>
        </div>
        {notifRows.map((row, i) => (
          <div key={i} className="flex items-center gap-4 py-4">
            <div className="flex-1">
              <p className="text-sm font-medium text-[#1B2B4B]">{row.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{row.desc}</p>
            </div>
            <div className="w-16 flex justify-center">
              <Toggle enabled={row.email} onToggle={() => row.setEmail(!row.email)} />
            </div>
            <div className="w-16 flex justify-center">
              <Toggle enabled={row.push} onToggle={() => row.setPush(!row.push)} />
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function SeguridadTab() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-6">
      <SectionCard title="Cambiar contraseña">
        <div className="space-y-4 max-w-md">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1.5 block">Contraseña actual</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                defaultValue="••••••••••"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#1B2B4B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-colors pr-10"
              />
              <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <InputField label="Nueva contraseña" value="" type="password" placeholder="Mínimo 8 caracteres" />
          <InputField label="Confirmar nueva contraseña" value="" type="password" placeholder="Repetir contraseña" />
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] transition-colors">
            <Shield className="w-4 h-4" />Actualizar contraseña
          </button>
        </div>
      </SectionCard>

      <SectionCard title="Sesiones activas">
        <div className="space-y-3">
          {[
            { device: "Chrome · macOS", location: "Asunción, PY", current: true, time: "Ahora" },
            { device: "Safari · iPhone", location: "Asunción, PY", current: false, time: "Hace 2 horas" },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-4 py-3 px-4 rounded-lg bg-slate-50">
              <div className="flex-1">
                <p className="text-sm font-medium text-[#1B2B4B] flex items-center gap-2">
                  {s.device}
                  {s.current && <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-semibold">Actual</span>}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{s.location} · {s.time}</p>
              </div>
              {!s.current && (
                <button className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                  <LogOut className="w-3 h-3" />Cerrar
                </button>
              )}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function PlanTab() {
  return (
    <div className="space-y-6">
      <SectionCard title="Tu plan actual">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-bold text-[#1B2B4B]">Premium</h4>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2563EB]/10 text-[#2563EB]">ACTIVO</span>
            </div>
            <p className="text-sm text-slate-500 mt-1">Proyectos ilimitados · Análisis IA avanzado · Soporte prioritario</p>
            <p className="text-xs text-slate-400 mt-2">Próxima facturación: 15 Abr 2025 · Gs. 450.000/mes</p>
          </div>
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 hover:bg-[#2563EB]/5 transition-colors">
            Cambiar plan
          </button>
        </div>
      </SectionCard>

      <SectionCard title="Historial de facturación">
        <div className="space-y-2">
          {[
            { date: "15 Mar 2025", amount: "Gs. 450.000", status: "Pagado" },
            { date: "15 Feb 2025", amount: "Gs. 450.000", status: "Pagado" },
            { date: "15 Ene 2025", amount: "Gs. 450.000", status: "Pagado" },
          ].map((f, i) => (
            <div key={i} className="flex items-center justify-between py-3 px-4 rounded-lg bg-slate-50">
              <div>
                <p className="text-sm font-medium text-[#1B2B4B]">{f.date}</p>
                <p className="text-xs text-slate-500">{f.amount}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">{f.status}</span>
                <button className="text-xs text-[#2563EB] hover:underline">Descargar</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function EquipoTab() {
  const members = [
    { name: "Arq. María González", email: "maria@gonzalezarq.com.py", role: "Administrador", initials: "MG", color: "bg-[#1B2B4B]" },
    { name: "Ing. Carlos Benítez", email: "carlos@gonzalezarq.com.py", role: "Editor", initials: "CB", color: "bg-[#2563EB]" },
    { name: "Arq. Laura Romero", email: "laura@gonzalezarq.com.py", role: "Editor", initials: "LR", color: "bg-[#7B68EE]" },
  ];

  return (
    <div className="space-y-6">
      <SectionCard title="Miembros del equipo">
        <div className="space-y-3">
          {members.map((m, i) => (
            <div key={i} className="flex items-center gap-4 py-3 px-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold", m.color)}>
                {m.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1B2B4B]">{m.name}</p>
                <p className="text-xs text-slate-500">{m.email}</p>
              </div>
              <span className={cn(
                "text-[10px] px-2 py-0.5 rounded-full font-semibold",
                m.role === "Administrador" ? "bg-[#1B2B4B]/10 text-[#1B2B4B]" : "bg-slate-100 text-slate-600"
              )}>
                {m.role}
              </span>
              {m.role !== "Administrador" && (
                <button className="text-xs text-slate-400 hover:text-red-500 transition-colors">Quitar</button>
              )}
            </div>
          ))}
        </div>
        <button className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#2563EB] border border-dashed border-[#2563EB]/30 hover:bg-[#2563EB]/5 transition-colors w-full justify-center">
          <Users className="w-4 h-4" />Invitar miembro
        </button>
      </SectionCard>
    </div>
  );
}

export default function Configuracion() {
  const [activeTab, setActiveTab] = useState<Tab>("perfil");

  const tabContent: Record<Tab, React.ReactNode> = {
    perfil: <PerfilTab />,
    empresa: <EmpresaTab />,
    notificaciones: <NotificacionesTab />,
    seguridad: <SeguridadTab />,
    plan: <PlanTab />,
    equipo: <EquipoTab />,
  };

  return (
    <AppLayout
      title="Configuración"
      breadcrumbs={[
        { label: "Configuración" },
      ]}
    >
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-[#1B2B4B] mb-6">Configuración</h1>

        <div className="flex flex-col md:flex-row gap-6">
          <nav className="md:w-56 shrink-0">
            <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden p-2 space-y-0.5">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
                    activeTab === tab.id
                      ? "bg-[#2563EB]/10 text-[#2563EB]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#1B2B4B]"
                  )}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
                </button>
              ))}
            </div>
          </nav>

          <div className="flex-1 min-w-0">
            {tabContent[activeTab]}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
