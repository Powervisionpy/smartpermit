import { useState, useEffect } from "react";
import {
  PlusCircle,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  FileText,
  MapPin,
  FolderOpen,
  BarChart3,
  Archive,
  Clock,
  ArrowRight,
  ClipboardList,
  Calendar,
  Target,
  Hourglass,
  Sparkles,
  Upload,
  Settings,
  Rocket,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";
import { Link } from "wouter";

type ProjectStatus =
  | "sin_comenzar"
  | "en_preparacion"
  | "listo"
  | "observado"
  | "aprobado"
  | "rechazado";

type KeyDateType = "target" | "waiting" | "resubmit" | "approved" | "rejected" | null;

interface KeyDate {
  type: KeyDateType;
  date: string | null;
  days: number | null;
  source: "manual" | "municipal" | null;
}

interface ProjectItem {
  id: string;
  project: string;
  municipality: string;
  type: string;
  status: ProjectStatus;
  date: string;
  keyDate: KeyDate;
  architect: { name: string; cap: string };
}

const statusConfig: Record<ProjectStatus, { label: string; color: string; bgColor: string }> = {
  sin_comenzar: { label: "Sin comenzar", color: "text-slate-600", bgColor: "bg-slate-100 text-slate-600 border-slate-200" },
  en_preparacion: { label: "En preparación", color: "text-[#2563EB]", bgColor: "bg-[#2563EB]/10 text-[#1D4ED8] border-[#2563EB]/20" },
  listo: { label: "Listo para presentar", color: "text-emerald-600", bgColor: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  observado: { label: "Observado", color: "text-orange-600", bgColor: "bg-orange-50 text-orange-700 border-orange-200" },
  aprobado: { label: "Aprobado", color: "text-emerald-700", bgColor: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  rechazado: { label: "Rechazado", color: "text-red-600", bgColor: "bg-red-50 text-red-700 border-red-200" },
};

const actionLabels: Record<ProjectStatus, string> = {
  sin_comenzar: "Completar checklist",
  en_preparacion: "Ver documentos",
  listo: "Descargar expediente",
  observado: "Ver observaciones",
  aprobado: "Ver historial",
  rechazado: "Ver detalle",
};

function formatKeyDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / 86400000);
}

function KeyDateCell({ keyDate }: { keyDate: KeyDate }) {
  if (!keyDate.type) {
    return <span className="text-slate-300">—</span>;
  }

  if (keyDate.type === "waiting") {
    return (
      <div className="flex items-center gap-1.5">
        <Hourglass className="w-3.5 h-3.5 text-slate-400" />
        <div>
          <span className="text-xs font-medium text-slate-500">En municipalidad</span>
          {keyDate.days != null && (
            <span className="text-xs text-slate-400 ml-1">· {keyDate.days} días</span>
          )}
        </div>
      </div>
    );
  }

  if (keyDate.type === "approved" && keyDate.date) {
    return (
      <div className="flex items-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        <span className="text-xs font-medium text-emerald-600">Aprobado · {formatKeyDate(keyDate.date)}</span>
      </div>
    );
  }

  if (keyDate.type === "rejected" && keyDate.date) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center text-white text-[8px] font-bold">✕</span>
        <span className="text-xs font-medium text-red-600">Rechazado · {formatKeyDate(keyDate.date)}</span>
      </div>
    );
  }

  if ((keyDate.type === "target" || keyDate.type === "resubmit") && keyDate.date) {
    const days = daysUntil(keyDate.date);
    const label = keyDate.type === "resubmit" ? "Re-presentar" : "Presentar";
    let colorClass = "text-slate-600";
    let iconColor = "text-slate-400";
    let bgClass = "";
    if (days < 7) {
      colorClass = "text-red-600";
      iconColor = "text-red-500";
      bgClass = "bg-red-50 px-2 py-1 -mx-2 rounded-md";
    } else if (days < 14) {
      colorClass = "text-amber-600";
      iconColor = "text-amber-500";
      bgClass = "bg-amber-50 px-2 py-1 -mx-2 rounded-md";
    }

    return (
      <div className={cn("flex flex-col gap-0.5", bgClass)}>
        <div className="flex items-center gap-1.5">
          <Target className={cn("w-3.5 h-3.5", iconColor)} />
          <span className={cn("text-xs font-medium", colorClass)}>
            {label} · {formatKeyDate(keyDate.date)}
          </span>
        </div>
        {days > 0 ? (
          <span className={cn("text-[10px] ml-5", days < 7 ? "text-red-500" : days < 14 ? "text-amber-500" : "text-slate-400")}>
            faltan {days} día{days !== 1 ? "s" : ""}
          </span>
        ) : days === 0 ? (
          <span className="text-[10px] ml-5 text-red-500 font-semibold">hoy</span>
        ) : (
          <span className="text-[10px] ml-5 text-red-500 font-semibold">vencido hace {Math.abs(days)} día{Math.abs(days) !== 1 ? "s" : ""}</span>
        )}
        {keyDate.source === "municipal" && (
          <span className="text-[9px] ml-5 px-1.5 py-0.5 rounded bg-orange-100 text-orange-600 font-semibold w-fit">plazo oficial</span>
        )}
      </div>
    );
  }

  return <span className="text-slate-300">—</span>;
}

const activePermits: ProjectItem[] = [
  {
    id: "TRM-001",
    project: "Edificio Palma 340",
    municipality: "Asunción",
    type: "Construcción",
    status: "en_preparacion",
    date: "15 Mar 2025",
    keyDate: { type: "target", date: "2026-05-15", days: null, source: "manual" },
    architect: { name: "Arq. María González", cap: "CAP-4521" },
  },
  {
    id: "TRM-002",
    project: "Local Comercial Luque",
    municipality: "Luque",
    type: "Habilitación",
    status: "en_preparacion",
    date: "18 Mar 2025",
    keyDate: { type: "target", date: "2026-06-01", days: null, source: "manual" },
    architect: { name: "Arq. Carlos Benítez", cap: "CAP-3187" },
  },
  {
    id: "TRM-004",
    project: "Depósito Industrial Norte",
    municipality: "San Lorenzo",
    type: "Construcción",
    status: "observado",
    date: "05 Mar 2025",
    keyDate: { type: "resubmit", date: "2026-04-14", days: null, source: "municipal" },
    architect: { name: "Arq. Lucía Ferreira", cap: "CAP-5903" },
  },
  {
    id: "TRM-005",
    project: "Casa Rodríguez",
    municipality: "Asunción",
    type: "Ampliación",
    status: "listo",
    date: "22 Mar 2025",
    keyDate: { type: "target", date: "2026-04-20", days: null, source: "manual" },
    architect: { name: "Arq. María González", cap: "CAP-4521" },
  },
  {
    id: "TRM-006",
    project: "Oficina Central Lambaré",
    municipality: "Asunción",
    type: "Habilitación",
    status: "sin_comenzar",
    date: "24 Mar 2025",
    keyDate: { type: null, date: null, days: null, source: null },
    architect: { name: "Arq. Tomás Insfrán", cap: "CAP-6210" },
  },
];

const actionItems = [
  {
    color: "bg-orange-500",
    project: "Depósito Industrial Norte",
    action: "Subí las observaciones de la municipalidad",
    status: "observado" as ProjectStatus,
  },
  {
    color: "bg-amber-400",
    project: "Local Comercial Luque",
    action: "El ESSAP vence en 5 días, renovalo antes de presentar",
    status: "en_preparacion" as ProjectStatus,
  },
  {
    color: "bg-[#2563EB]",
    project: "Edificio Palma 340",
    action: "¿Recibiste respuesta? Actualizá el estado",
    status: "en_preparacion" as ProjectStatus,
  },
];

interface AlertItem {
  type: "vencimiento" | "inactividad" | "sin_actualizar" | "slot" | "regulacion";
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  time: string;
  borderColor: string;
  bgColor: string;
}

const alerts: AlertItem[] = [
  {
    type: "vencimiento",
    icon: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    title: "Vence pronto: ESSAP en Local Comercial Luque",
    subtitle: "Vence el 30 Mar 2025 — renovalo antes de presentar",
    time: "hace 2 horas",
    borderColor: "border-amber-200",
    bgColor: "bg-amber-50",
  },
  {
    type: "regulacion",
    icon: <ClipboardList className="h-4 w-4 text-[#2563EB]" />,
    title: "Municipalidad de Luque actualizó formulario A-12",
    subtitle: "Revisá tus proyectos activos en ese municipio",
    time: "hace 1 día",
    borderColor: "border-blue-200",
    bgColor: "bg-blue-50",
  },
  {
    type: "sin_actualizar",
    icon: <Clock className="h-4 w-4 text-violet-500" />,
    title: "Edificio Palma 340 lleva 35 días presentado",
    subtitle: "¿Hubo novedades? Actualizá el estado",
    time: "hace 3 días",
    borderColor: "border-violet-200",
    bgColor: "bg-violet-50",
  },
];

const projectsActive = activePermits.filter(p =>
  ["sin_comenzar", "en_preparacion", "listo", "observado"].includes(p.status)
).length;
const approvedThisMonth = 7;
const totalPresented = 32;
const approvalRate = Math.round((approvedThisMonth / totalPresented) * 100);
const completedTotal = 24;

const onboardingSteps = [
  {
    icon: PlusCircle,
    title: "Creá tu primer proyecto",
    desc: "Definí el tipo de obra, municipio y datos básicos del proyecto.",
    action: "Crear proyecto",
    href: "/nuevo-permiso",
    color: "text-[#2563EB]",
    bg: "bg-[#2563EB]/10",
  },
  {
    icon: Upload,
    title: "Subí tus documentos",
    desc: "Cargá planos, formularios y certificados. La IA los analiza automáticamente.",
    action: "Ver cómo funciona",
    href: "/nuevo-permiso",
    color: "text-[#7B68EE]",
    bg: "bg-[#7B68EE]/10",
  },
  {
    icon: Settings,
    title: "Configurá tu perfil",
    desc: "Agregá tus municipios frecuentes y datos de facturación.",
    action: "Ir a configuración",
    href: "/configuracion",
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
];

function Onboarding({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="flex-1 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7B68EE] mb-5 shadow-lg shadow-[#2563EB]/20">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[28px] font-bold text-[#1B2B4B] tracking-tight">
            ¡Bienvenida a Smartpermit, María!
          </h1>
          <p className="text-slate-500 mt-2 text-base max-w-md mx-auto leading-relaxed">
            Tu cuenta está lista. Seguí estos pasos para empezar a gestionar permisos de construcción.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {onboardingSteps.map((step, i) => (
            <div
              key={step.title}
              className="group bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-5 hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-sm font-bold text-slate-300 w-6 text-right">{i + 1}</span>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", step.bg)}>
                  <step.icon className={cn("w-6 h-6", step.color)} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-semibold text-[#1B2B4B]">{step.title}</h3>
                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 h-9 text-[#2563EB] border-[#2563EB]/20 bg-[#2563EB]/5 hover:bg-[#2563EB]/10 font-medium"
                asChild
              >
                <Link href={step.href}>
                  {step.action}
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#1B2B4B] to-[#2563EB] rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold">¿Ya tenés experiencia con permisos?</p>
              <p className="text-white/60 text-sm mt-0.5">Saltar al dashboard completo con datos de ejemplo</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="bg-white/15 text-white hover:bg-white/25 border-0 font-medium h-9"
            onClick={onDismiss}
          >
            Ir al dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return typeof window !== "undefined"
        ? sessionStorage.getItem("smartpermit_onboarding_dismissed") !== "true"
        : true;
    } catch {
      return true;
    }
  });

  const dismissOnboarding = () => {
    sessionStorage.setItem("smartpermit_onboarding_dismissed", "true");
    setShowOnboarding(false);
  };

  return (
    <AppLayout title="Dashboard">
      {showOnboarding ? (
        <Onboarding onDismiss={dismissOnboarding} />
      ) : (
      <div className="flex-1 space-y-6 p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1B2B4B]">Buenos días, María</h1>
          <p className="text-slate-500 mt-1">Tenés {projectsActive} proyectos activos y {actionItems.length} acciones pendientes</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Proyectos activos"
            value={String(projectsActive)}
            icon={<FolderOpen className="h-5 w-5 text-[#2563EB]" />}
            trend="+1 este mes"
          />
          <StatCard
            title="Aprobados este mes"
            value={String(approvedThisMonth)}
            icon={<CheckCircle2 className="h-5 w-5 text-[#10B981]" />}
            trend="↑ 12% vs mes anterior"
          />
          <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500">Tasa de aprobación</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#10B981]/10">
                  <BarChart3 className="h-5 w-5 text-[#10B981]" />
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#1B2B4B] mb-2">{approvalRate}%</div>
                <Progress value={approvalRate} className="h-1.5 bg-slate-100" />
              </div>
            </CardContent>
          </Card>
          <StatCard
            title="Proyectos completados"
            value={String(completedTotal)}
            icon={<Archive className="h-5 w-5 text-[#1B2B4B]" />}
            trend="Total desde que empezaste"
          />
        </div>

        <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-[#1B2B4B]">Trámites en curso</CardTitle>
                    <CardDescription>Seguimiento en tiempo real de tus gestiones</CardDescription>
                  </div>
                  <Link href="/seguimiento">
                    <Button variant="outline" size="sm" className="h-8 text-[#2563EB] border-[#2563EB]/20 bg-[#2563EB]/5 hover:bg-[#2563EB]/10">
                      Ver todos
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="p-0 overflow-x-auto">
                <Table className="min-w-[700px]">
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="border-b-slate-100 hover:bg-transparent">
                      <TableHead className="font-medium text-slate-500 py-3 min-w-[200px] w-[30%]">Proyecto</TableHead>
                      <TableHead className="font-medium text-slate-500 whitespace-nowrap">Municipio</TableHead>
                      <TableHead className="font-medium text-slate-500 whitespace-nowrap">Tipo</TableHead>
                      <TableHead className="font-medium text-slate-500 whitespace-nowrap min-w-[160px]">Arquitecto</TableHead>
                      <TableHead className="font-medium text-slate-500 whitespace-nowrap">Estado</TableHead>
                      <TableHead className="font-medium text-slate-500 whitespace-nowrap">Fecha clave</TableHead>
                      <TableHead className="text-right font-medium text-slate-500 whitespace-nowrap">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activePermits.map((permit) => {
                      const config = statusConfig[permit.status];
                      const action = actionLabels[permit.status];
                      return (
                        <TableRow key={permit.id} className="border-b-slate-100 hover:bg-slate-50/50">
                          <TableCell className="py-4 min-w-[200px]">
                            <div className="font-medium text-[#1B2B4B] leading-snug">{permit.project}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{permit.id} · {permit.date}</div>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              {permit.municipality}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-slate-600 whitespace-nowrap">{permit.type}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            <div className="text-sm text-[#1B2B4B] font-medium leading-snug">{permit.architect.name}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{permit.architect.cap}</div>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <Badge variant="outline" className={cn("font-medium text-xs", config.bgColor)}>
                              {config.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <KeyDateCell keyDate={permit.keyDate} />
                          </TableCell>
                          <TableCell className="text-right">
                            <Link href={
                              permit.status === "sin_comenzar" ? "/nuevo-permiso" :
                              permit.status === "en_preparacion" || permit.status === "observado" ? `/proyecto/${permit.id}` :
                              "/seguimiento"
                            }>
                              <Button variant="ghost" size="sm" className="text-[#2563EB] hover:text-[#1d4ed8] hover:bg-blue-50 h-8 px-2 font-medium text-xs">
                                {action} <ChevronRight className="ml-1 h-3.5 w-3.5" />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
              <CardHeader className="pb-3 px-5 pt-5">
                <CardTitle className="text-base font-semibold text-[#1B2B4B]">Requieren acción</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <div className="flex flex-col gap-3">
                  {actionItems.map((item, i) => (
                    <div key={i} className="rounded-lg border border-slate-200 p-3 flex flex-col gap-2 hover:bg-slate-50/50 transition-colors">
                      <div className="flex items-start gap-2.5">
                        <div className={cn("w-2.5 h-2.5 rounded-full mt-1 shrink-0", item.color)} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1B2B4B] leading-tight">{item.project}</p>
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.action}</p>
                        </div>
                      </div>
                      <Link href="/seguimiento">
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-[#2563EB] hover:bg-blue-50 w-full justify-start px-2">
                          Ir al proyecto <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  ))}

                  <Link href="/nuevo-permiso" className="mt-1">
                    <Button variant="outline" className="w-full justify-start border-dashed border-slate-300 text-slate-500 hover:text-[#1B2B4B] hover:border-slate-400 h-9">
                      <PlusCircle className="mr-2 h-4 w-4" /> Nuevo proyecto
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
              <CardHeader className="pb-3 px-5 pt-5 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold text-[#1B2B4B]">Alertas recientes</CardTitle>
                <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100 border-transparent px-1.5 font-bold text-xs">{alerts.length}</Badge>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <div className="flex flex-col gap-3">
                  {alerts.map((alert, i) => (
                    <div key={i} className={cn("rounded-lg border p-3 flex flex-col gap-1.5", alert.borderColor, alert.bgColor)}>
                      <div className="flex items-start gap-2.5">
                        <div className="shrink-0 mt-0.5">{alert.icon}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1B2B4B] leading-tight">{alert.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{alert.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pl-6">
                        <span className="text-[11px] text-slate-400">{alert.time}</span>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] text-slate-500 hover:text-[#1B2B4B] px-2">
                          Entendido
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      )}
    </AppLayout>
  );
}

function StatCard({ title, value, icon, trend }: { title: string; value: string; icon: React.ReactNode; trend: string }) {
  return (
    <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-500">{title}</span>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 border border-slate-100">{icon}</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-[#1B2B4B]">{value}</div>
          <div className="text-xs text-slate-500 mt-1">{trend}</div>
        </div>
      </CardContent>
    </Card>
  );
}
