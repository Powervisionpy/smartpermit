import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  CircleDashed,
  FileText,
  MapPin,
  Calendar,
  Building,
  Download,
  ChevronRight,
  XCircle,
  Eye,
  Trash2,
  RotateCcw,
  ArrowRight,
  MessageSquare,
  PartyPopper,
  AlertTriangle,
  Sparkles,
  FolderOpen,
  MoreHorizontal,
  CircleAlert,
  Layers,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import AppLayout from "@/components/AppLayout";
import { cn } from "@/lib/utils";

type ProjectStatus =
  | "sin_comenzar"
  | "en_preparacion"
  | "listo"
  | "observado"
  | "aprobado"
  | "rechazado";

interface ProjectItem {
  id: string;
  project: string;
  municipality: string;
  type: string;
  status: ProjectStatus;
  progress: number;
  dateCreated: string;
  dateClosed?: string;
  expediente?: string;
  docsApproved?: number;
  docsTotal?: number;
  daysActive?: number;
  lastActivity?: string;
}

const statusConfig: Record<ProjectStatus, { label: string; color: string; bgColor: string; borderColor: string; icon: React.ReactNode; dotColor: string }> = {
  sin_comenzar: {
    label: "Sin comenzar",
    color: "text-slate-600",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    icon: <CircleDashed className="w-4 h-4 text-slate-400" />,
    dotColor: "bg-slate-300",
  },
  en_preparacion: {
    label: "En preparación",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: <Clock className="w-4 h-4 text-blue-500" />,
    dotColor: "bg-blue-500",
  },
  listo: {
    label: "Listo para presentar",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
    dotColor: "bg-emerald-500",
  },
  observado: {
    label: "Observado",
    color: "text-orange-700",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    icon: <AlertTriangle className="w-4 h-4 text-orange-500" />,
    dotColor: "bg-orange-500",
  },
  aprobado: {
    label: "Aprobado",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-300",
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
    dotColor: "bg-emerald-500",
  },
  rechazado: {
    label: "Rechazado",
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    icon: <XCircle className="w-4 h-4 text-red-500" />,
    dotColor: "bg-red-500",
  },
};

interface HistorialMeta {
  startDate: string;
  endDate: string;
  firstAttemptApproved: boolean;
  commonErrors: string[];
}

const historialMeta: Record<string, HistorialMeta> = {
  "TRM-003": { startDate: "2025-01-10", endDate: "2025-03-10", firstAttemptApproved: true, commonErrors: ["ESSAP vencido"] },
  "TRM-007": { startDate: "2024-12-05", endDate: "2025-02-15", firstAttemptApproved: false, commonErrors: ["Firma profesional faltante", "Retiro frontal incorrecto"] },
  "TRM-008": { startDate: "2024-11-20", endDate: "2025-01-28", firstAttemptApproved: false, commonErrors: ["ESSAP vencido", "Memoria descriptiva incompleta"] },
};

function daysBetween(a: string, b: string): number {
  return Math.ceil((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
}

function formatDateShort(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

const allProjects: ProjectItem[] = [
  { id: "TRM-001", project: "Edificio Palma 340", municipality: "Asunción", type: "Construcción", status: "en_preparacion", progress: 60, dateCreated: "15 Mar 2025", docsApproved: 4, docsTotal: 7, daysActive: 11, lastActivity: "Hace 2 horas" },
  { id: "TRM-002", project: "Local Comercial Luque", municipality: "Luque", type: "Habilitación", status: "en_preparacion", progress: 45, dateCreated: "18 Mar 2025", docsApproved: 3, docsTotal: 6, daysActive: 8, lastActivity: "Ayer" },
  { id: "TRM-004", project: "Depósito Industrial Norte", municipality: "San Lorenzo", type: "Construcción", status: "observado", progress: 100, dateCreated: "05 Mar 2025", expediente: "SLO-2025-00312", daysActive: 21, lastActivity: "Hace 1 día" },
  { id: "TRM-005", project: "Casa Rodríguez", municipality: "Asunción", type: "Ampliación", status: "listo", progress: 100, dateCreated: "22 Mar 2025", docsApproved: 7, docsTotal: 7, daysActive: 4, lastActivity: "Hace 3 horas" },
  { id: "TRM-006", project: "Oficina Central Lambaré", municipality: "Asunción", type: "Habilitación", status: "sin_comenzar", progress: 0, dateCreated: "24 Mar 2025", docsApproved: 0, docsTotal: 5, daysActive: 2, lastActivity: "24 Mar 2025" },
  { id: "TRM-003", project: "Casa Flia. Benítez", municipality: "Fernando de la Mora", type: "Ampliación", status: "aprobado", progress: 100, dateCreated: "10 Ene 2025", dateClosed: "10 Mar 2025", expediente: "FDM-2025-00198" },
  { id: "TRM-007", project: "Galpón Industrial Sur", municipality: "San Lorenzo", type: "Construcción", status: "aprobado", progress: 100, dateCreated: "05 Dic 2024", dateClosed: "15 Feb 2025", expediente: "SLO-2024-01102" },
  { id: "TRM-008", project: "Consultorio Médico Luque", municipality: "Luque", type: "Habilitación", status: "rechazado", progress: 100, dateCreated: "20 Nov 2024", dateClosed: "28 Ene 2025", expediente: "LUQ-2024-00745" },
];

const activeStatuses: ProjectStatus[] = ["sin_comenzar", "en_preparacion", "listo", "observado"];
const historyStatuses: ProjectStatus[] = ["aprobado", "rechazado"];

type Tab = "activos" | "historial";
type DetailView = "list" | "detail";

function StatusPill({ status }: { status: ProjectStatus }) {
  const config = statusConfig[status];
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border",
      config.bgColor, config.color, config.borderColor,
    )}>
      {config.icon}
      {config.label}
    </span>
  );
}

function ProjectCard({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  const config = statusConfig[project.status];
  const isObservado = project.status === "observado";
  const isListo = project.status === "listo";
  const isSinComenzar = project.status === "sin_comenzar";

  const ctaLabel = {
    sin_comenzar: "Completar checklist",
    en_preparacion: "Continuar preparación",
    listo: "Descargar expediente",
    observado: "Ver observaciones",
    aprobado: "Ver detalle",
    rechazado: "Ver detalle",
  }[project.status];

  return (
    <div
      className={cn(
        "group relative rounded-xl border bg-white transition-all duration-200 hover:shadow-md cursor-pointer overflow-hidden",
        isObservado ? "border-orange-200 hover:border-orange-300" :
        isListo ? "border-emerald-200 hover:border-emerald-300" :
        "border-slate-200 hover:border-slate-300"
      )}
      onClick={onOpen}
    >
      <div className={cn(
        "absolute top-0 left-0 w-1 h-full rounded-l-xl",
        config.dotColor,
      )} />

      {isObservado && (
        <div className="bg-orange-50 border-b border-orange-100 px-5 py-2 flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
          <span className="text-xs font-medium text-orange-700">Requiere atención — la municipalidad dejó observaciones</span>
        </div>
      )}

      {isListo && (
        <div className="bg-emerald-50 border-b border-emerald-100 px-5 py-2 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-xs font-medium text-emerald-700">Expediente completo — listo para presentar en la municipalidad</span>
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-base font-semibold text-[#1B2B4B] truncate">{project.project}</h3>
              <StatusPill status={project.status} />
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {project.municipality}
              </span>
              <span className="text-slate-300">·</span>
              <span>{project.type}</span>
              <span className="text-slate-300">·</span>
              <span>{project.id}</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-400">Creado {project.dateCreated}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="shrink-0 text-slate-400 hover:text-slate-600 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => { e.stopPropagation(); }}
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-slate-500">
            {project.docsApproved !== undefined && project.docsTotal !== undefined && (
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: project.docsTotal }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-2 h-2 rounded-full transition-colors",
                        i < project.docsApproved! ? "bg-emerald-400" : "bg-slate-200"
                      )}
                    />
                  ))}
                </div>
                <span className="text-slate-500">
                  {project.docsApproved}/{project.docsTotal} docs
                </span>
              </div>
            )}
            {project.lastActivity && (
              <span className="text-slate-400">{project.lastActivity}</span>
            )}
          </div>

          <Button
            variant={isObservado ? "default" : isListo ? "default" : "outline"}
            size="sm"
            className={cn(
              "text-xs h-8 gap-1.5 shrink-0 font-medium",
              isObservado ? "bg-orange-600 hover:bg-orange-700 text-white" :
              isListo ? "bg-emerald-600 hover:bg-emerald-700 text-white" :
              "border-slate-200 text-[#1B2B4B] hover:bg-slate-50"
            )}
            onClick={(e) => { e.stopPropagation(); onOpen(); }}
          >
            {ctaLabel}
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function HistoryCard({ project, onOpen, onDelete, showDeleteConfirm, setShowDeleteConfirm }: {
  project: ProjectItem;
  onOpen: () => void;
  onDelete: () => void;
  showDeleteConfirm: boolean;
  setShowDeleteConfirm: (v: boolean) => void;
}) {
  const meta = historialMeta[project.id];
  const days = meta ? daysBetween(meta.startDate, meta.endDate) : null;
  const statusLabel = project.status === "aprobado" ? "Aprobado" : "Rechazado";

  return (
    <div className="group relative rounded-xl border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:shadow-md">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-base font-semibold text-[#1B2B4B] truncate">{project.project}</h3>
              <StatusPill status={project.status} />
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {project.municipality}
              </span>
              <span className="text-slate-300">·</span>
              <span>{project.type}</span>
              {project.expediente && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono text-slate-400">Exp. {project.expediente}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            {meta ? (
              <>
                <span>Iniciado · {formatDateShort(meta.startDate)}</span>
                <ArrowRight className="w-3 h-3 text-slate-300" />
                <span className={project.status === "aprobado" ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}>
                  {statusLabel} · {formatDateShort(meta.endDate)}
                </span>
                {days !== null && (
                  <>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-400">{days} días</span>
                  </>
                )}
              </>
            ) : (
              <>
                <span>{project.dateCreated}</span>
                <ArrowRight className="w-3 h-3 text-slate-300" />
                <span>{project.dateClosed}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="text-[#2563EB] hover:bg-blue-50 h-8 px-3 text-xs gap-1" onClick={onOpen}>
              <Eye className="w-3.5 h-3.5" /> Ver detalle
            </Button>
            {showDeleteConfirm ? (
              <div className="flex items-center gap-1 bg-red-50 rounded-lg px-2 py-1">
                <span className="text-[11px] text-red-600">¿Eliminar?</span>
                <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-100 h-6 px-2 text-[11px]" onClick={onDelete}>
                  Sí
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-100 h-6 px-2 text-[11px]" onClick={() => setShowDeleteConfirm(false)}>
                  No
                </Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-red-500 hover:bg-red-50 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setShowDeleteConfirm(true)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function HistorialKPIs({ projects }: { projects: ProjectItem[] }) {
  const closed = projects.filter(p => historialMeta[p.id]);
  const approved = closed.filter(p => p.status === "aprobado");
  const total = closed.length;

  const tasaAprobacion = total > 0 ? Math.round((approved.length / total) * 100) : 0;
  const tasaColor = tasaAprobacion > 70 ? "text-emerald-600" : tasaAprobacion >= 40 ? "text-amber-600" : "text-red-600";

  const firstAttemptApproved = approved.filter(p => historialMeta[p.id]?.firstAttemptApproved).length;

  const avgDays = approved.length > 0
    ? Math.round(approved.reduce((sum, p) => sum + daysBetween(historialMeta[p.id].startDate, historialMeta[p.id].endDate), 0) / approved.length)
    : 0;

  const municipioDays: Record<string, { total: number; count: number }> = {};
  approved.forEach(p => {
    const m = p.municipality;
    const d = daysBetween(historialMeta[p.id].startDate, historialMeta[p.id].endDate);
    if (!municipioDays[m]) municipioDays[m] = { total: 0, count: 0 };
    municipioDays[m].total += d;
    municipioDays[m].count += 1;
  });
  const top3Municipios = Object.entries(municipioDays)
    .map(([m, v]) => ({ name: m, avg: Math.round(v.total / v.count) }))
    .sort((a, b) => a.avg - b.avg)
    .slice(0, 3);

  const errorCount: Record<string, number> = {};
  closed.forEach(p => {
    historialMeta[p.id]?.commonErrors.forEach(e => {
      errorCount[e] = (errorCount[e] || 0) + 1;
    });
  });
  const top3Errors = Object.entries(errorCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className={cn("text-2xl font-bold", tasaColor)}>{tasaAprobacion}%</p>
        <p className="text-xs text-slate-500 mt-1">Tasa de aprobación</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-2xl font-bold text-[#1B2B4B]">{firstAttemptApproved} <span className="text-sm font-normal text-slate-400">de {approved.length}</span></p>
        <p className="text-xs text-slate-500 mt-1">Al primer intento</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-2xl font-bold text-[#1B2B4B]">{avgDays} <span className="text-sm font-normal text-slate-400">días</span></p>
        <p className="text-xs text-slate-500 mt-1">Tiempo promedio</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Municipios más rápidos</p>
        <div className="space-y-1.5">
          {top3Municipios.map((m, i) => (
            <div key={m.name} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={cn("text-[10px] font-bold w-4 text-center shrink-0", i === 0 ? "text-[#2563EB]" : "text-slate-400")}>{i + 1}</span>
                <span className={cn("text-xs truncate", i === 0 ? "font-semibold text-[#1B2B4B]" : "text-slate-600")}>{m.name}</span>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">{m.avg}d</span>
            </div>
          ))}
          {top3Municipios.length === 0 && <p className="text-xs text-slate-400">Sin datos</p>}
        </div>
      </div>
      <div className="rounded-xl border border-red-100 bg-red-50/30 p-4 col-span-2 sm:col-span-1">
        <p className="text-[11px] font-semibold text-red-400 uppercase tracking-wider mb-2">Errores frecuentes</p>
        <div className="space-y-1.5">
          {top3Errors.map(([error, count], i) => (
            <div key={error} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={cn("text-[10px] font-bold w-4 text-center shrink-0", i === 0 ? "text-red-500" : "text-slate-400")}>{i + 1}</span>
                <span className={cn("text-xs truncate", i === 0 ? "font-semibold text-red-700" : "text-slate-600")}>{error}</span>
              </div>
              <span className="text-[10px] text-red-400 bg-red-50 rounded-full px-1.5 py-0.5 shrink-0">{count}×</span>
            </div>
          ))}
          {top3Errors.length === 0 && <p className="text-xs text-slate-400">Sin datos</p>}
        </div>
      </div>
    </div>
  );
}

export default function Seguimiento() {
  const [tab, setTab] = useState<Tab>("activos");
  const [view, setView] = useState<DetailView>("list");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const activeProjects = allProjects.filter(p => activeStatuses.includes(p.status));
  const historyProjects = allProjects.filter(p => historyStatuses.includes(p.status));

  const observadosCount = activeProjects.filter(p => p.status === "observado").length;
  const listosCount = activeProjects.filter(p => p.status === "listo").length;
  const enPrepCount = activeProjects.filter(p => p.status === "en_preparacion" || p.status === "sin_comenzar").length;

  const openDetail = (p: ProjectItem) => {
    setSelectedProject(p);
    setView("detail");
  };

  const backToList = () => {
    setView("list");
    setSelectedProject(null);
  };

  if (view === "detail" && selectedProject) {
    return (
      <AppLayout
        title="Seguimiento"
        breadcrumbs={[
          { label: "Mis Trámites", href: "/seguimiento" },
          { label: selectedProject.municipality },
          { label: selectedProject.id },
        ]}
      >
        <ProjectDetail project={selectedProject} onBack={backToList} />
      </AppLayout>
    );
  }

  const sortedActive = [...activeProjects].sort((a, b) => {
    const priority: Record<ProjectStatus, number> = {
      observado: 0,
      listo: 1,
      en_preparacion: 2,
      sin_comenzar: 3,
      aprobado: 4,
      rechazado: 5,
    };
    return priority[a.status] - priority[b.status];
  });

  return (
    <AppLayout title="Seguimiento">
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1B2B4B]">Mis Trámites</h1>
            <p className="text-slate-500 mt-1">Seguimiento de todos tus proyectos de permisos</p>
          </div>

          {tab === "activos" ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={cn(
                "rounded-xl border p-4",
                observadosCount > 0 ? "bg-orange-50/50 border-orange-200" : "bg-slate-50/50 border-slate-200"
              )}>
                <div className="flex items-center justify-between mb-2">
                  <CircleAlert className={cn("w-5 h-5", observadosCount > 0 ? "text-orange-500" : "text-slate-300")} />
                  {observadosCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  )}
                </div>
                <p className={cn("text-2xl font-bold", observadosCount > 0 ? "text-orange-700" : "text-slate-400")}>{observadosCount}</p>
                <p className="text-xs text-slate-500 mt-0.5">Requieren atención</p>
              </div>
              <div className={cn(
                "rounded-xl border p-4",
                listosCount > 0 ? "bg-emerald-50/50 border-emerald-200" : "bg-slate-50/50 border-slate-200"
              )}>
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle2 className={cn("w-5 h-5", listosCount > 0 ? "text-emerald-500" : "text-slate-300")} />
                </div>
                <p className={cn("text-2xl font-bold", listosCount > 0 ? "text-emerald-700" : "text-slate-400")}>{listosCount}</p>
                <p className="text-xs text-slate-500 mt-0.5">Listos para presentar</p>
              </div>
              <div className="rounded-xl border bg-slate-50/50 border-slate-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <Layers className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-2xl font-bold text-[#1B2B4B]">{enPrepCount}</p>
                <p className="text-xs text-slate-500 mt-0.5">En preparación</p>
              </div>
            </div>
          ) : (
            <HistorialKPIs projects={historyProjects} />
          )}

          <div className="flex items-center justify-between">
            <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setTab("activos")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-all",
                  tab === "activos"
                    ? "bg-white text-[#1B2B4B] shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                Activos
                <span className={cn(
                  "ml-2 text-xs px-1.5 py-0.5 rounded-full",
                  tab === "activos" ? "bg-[#2563EB] text-white" : "bg-slate-200 text-slate-500"
                )}>{activeProjects.length}</span>
              </button>
              <button
                onClick={() => setTab("historial")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-all",
                  tab === "historial"
                    ? "bg-white text-[#1B2B4B] shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                Historial
                <span className={cn(
                  "ml-2 text-xs px-1.5 py-0.5 rounded-full",
                  tab === "historial" ? "bg-[#2563EB] text-white" : "bg-slate-200 text-slate-500"
                )}>{historyProjects.length}</span>
              </button>
            </div>
          </div>

          {tab === "activos" ? (
            <div className="space-y-3">
              {sortedActive.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={() => openDetail(p)} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {historyProjects.length === 0 ? (
                <div className="text-center py-16">
                  <FolderOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500">No hay proyectos en el historial</p>
                </div>
              ) : (
                historyProjects.map((p) => (
                  <HistoryCard
                    key={p.id}
                    project={p}
                    onOpen={() => openDetail(p)}
                    onDelete={() => setShowDeleteConfirm(null)}
                    showDeleteConfirm={showDeleteConfirm === p.id}
                    setShowDeleteConfirm={(v) => setShowDeleteConfirm(v ? p.id : null)}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function ProjectDetail({ project, onBack }: { project: ProjectItem; onBack: () => void }) {
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const config = statusConfig[project.status];

  const timelineSteps = getTimelineForStatus(project.status);
  const nextActions = getNextActions(project.status);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-[#1B2B4B] -ml-2 mb-2" onClick={onBack}>
          ← Volver a Mis Trámites
        </Button>

        <div className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden shadow-sm">
          <div className={cn(
            "h-1.5",
            project.status === "observado" ? "bg-orange-400" :
            project.status === "listo" ? "bg-emerald-400" :
            project.status === "en_preparacion" ? "bg-blue-400" :
            project.status === "aprobado" ? "bg-emerald-500" :
            project.status === "rechazado" ? "bg-red-400" :
            "bg-slate-300"
          )} />
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#1B2B4B]">{project.project}</h1>
                  <StatusPill status={project.status} />
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {project.municipality}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {project.dateCreated}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building className="w-4 h-4" />
                    {project.type}
                  </div>
                  {project.expediente && (
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      Exp. {project.expediente}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {project.status === "listo" && (
                  <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Download className="w-4 h-4" />
                    Descargar expediente
                  </Button>
                )}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-[#1B2B4B]">Progreso del expediente</span>
                <span className="text-sm font-bold text-[#2563EB]">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-2 bg-[#E5E7EB]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
              <CardHeader className="bg-white border-b border-[#E5E7EB] pb-4">
                <CardTitle className="text-lg font-bold text-[#1B2B4B]">Historial del trámite</CardTitle>
                <CardDescription>Seguimiento detallado de todas las etapas</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative pl-8 space-y-8">
                  <div className="absolute top-4 bottom-4 left-[15px] w-[2px] bg-gradient-to-b from-[#1B2B4B] via-[#2563EB] to-[#E5E7EB]" />
                  {timelineSteps.map((step, i) => (
                    <div key={i} className={cn("relative", step.current && "bg-blue-50/50 -mx-4 p-4 rounded-xl border border-blue-100")}>
                      {step.done && (
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                        </div>
                      )}
                      {step.current && (
                        <div className={cn("absolute top-[18px]", step.current ? "-left-[23px]" : "-left-[39px]")}>
                          <div className="w-3 h-3 bg-[#2563EB] rounded-full ring-4 ring-[#2563EB]/20 animate-pulse" />
                        </div>
                      )}
                      {step.pending && (
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CircleDashed className="w-6 h-6 text-[#9CA3AF]" />
                        </div>
                      )}
                      <div className={cn("flex flex-col gap-1", step.pending && "opacity-60")}>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className={cn("text-base font-semibold", step.current ? "text-[#2563EB]" : step.done ? "text-[#1B2B4B]" : "text-[#4B5563] font-medium")}>{step.title}</h3>
                          {step.date && <span className={cn("text-sm", step.current ? "text-[#2563EB]/80 font-medium" : "text-slate-500")}>{step.date}</span>}
                        </div>
                        <p className={cn("text-sm", step.current ? "text-[#1B2B4B]" : "text-slate-500")}>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {project.status === "observado" && (
              <Card className="border-orange-200 shadow-sm bg-orange-50/30 overflow-hidden">
                <div className="h-1 bg-orange-400" />
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold text-orange-800 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Observaciones de la municipalidad
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-white rounded-lg border border-orange-200 p-4 text-sm text-[#1B2B4B]">
                    <p className="font-medium mb-1">Observación recibida el 20 Mar 2025:</p>
                    <p className="text-slate-600">"El plano de instalación eléctrica no coincide con la memoria de cálculo. Corregir y re-presentar junto con actualización del plano sanitario."</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 text-sm">
                    <p className="font-medium text-[#1D4ED8] mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Sugerencia de Smartpermit
                    </p>
                    <p className="text-slate-600">Corregí el plano eléctrico (doc. 4) y actualizá el plano sanitario (doc. 3). Después volvé a "En preparación" para re-analizar.</p>
                  </div>
                  <Button className="bg-orange-600 hover:bg-orange-700 text-white w-full">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Volver a En preparación para corregir
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-[#E5E7EB] pb-3 pt-4 px-5">
                <CardTitle className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  Datos del expediente
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  {project.expediente && (
                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">N° Expediente</span>
                      <span className="font-medium text-[#1B2B4B] font-mono">{project.expediente}</span>
                    </div>
                  )}
                  <div className="col-span-1 flex flex-col gap-1">
                    <span className="text-slate-500 text-xs">Municipio</span>
                    <span className="font-medium text-[#1B2B4B]">{project.municipality}</span>
                  </div>
                  <div className="col-span-1 flex flex-col gap-1">
                    <span className="text-slate-500 text-xs">Tipo</span>
                    <span className="font-medium text-[#1B2B4B]">{project.type}</span>
                  </div>
                  <div className="col-span-2 flex flex-col gap-1">
                    <span className="text-slate-500 text-xs">Fecha de creación</span>
                    <span className="font-medium text-[#1B2B4B]">{project.dateCreated}</span>
                  </div>
                  {project.dateClosed && (
                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Fecha de cierre</span>
                      <span className="font-medium text-[#1B2B4B]">{project.dateClosed}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {nextActions.length > 0 && (
              <Card className="border-blue-100 shadow-sm bg-blue-50/30 overflow-hidden">
                <div className="h-1 bg-[#2563EB]" />
                <CardContent className="p-5">
                  <h3 className="font-semibold text-[#1B2B4B] mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2563EB]" />
                    Próximas acciones
                  </h3>
                  <div className="space-y-2">
                    {nextActions.map((action, i) => (
                      <Button
                        key={i}
                        variant={action.primary ? "default" : "outline"}
                        className={cn(
                          "w-full justify-start text-sm h-10",
                          action.primary
                            ? "bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
                            : "border-slate-200 text-[#1B2B4B] hover:bg-white"
                        )}
                        onClick={() => {
                          if (action.label === "Marcar como Aprobado") setShowApprovalModal(true);
                        }}
                      >
                        {action.icon}
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-[#E5E7EB] pb-3 pt-4 px-5 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-semibold text-[#1B2B4B]">Documentos</CardTitle>
                <Badge variant="secondary" className="font-normal text-xs">6</Badge>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-[#E5E7EB]">
                  {["Plano de arquitectura.pdf", "Plano de estructura.pdf", "Plano sanitario.pdf", "Memoria de cálculo.pdf", "Formulario A-1.pdf", "Seguro de obra.pdf"].map((name) => (
                    <div key={name} className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-1.5 bg-blue-50 rounded text-[#2563EB] shrink-0">
                          <FileText className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-medium text-[#1B2B4B] truncate">{name}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-7 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity text-xs px-2">
                        Ver
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {showApprovalModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowApprovalModal(false)}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="text-center mb-5">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 rounded-full mb-3">
                  <PartyPopper className="w-7 h-7 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-[#1B2B4B]">¡Felicitaciones!</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Marcaste este proyecto como aprobado. Se liberará 1 slot en tu plan Premium y el proyecto pasará al historial.
                </p>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-sm font-medium text-[#1B2B4B] block mb-1.5">Fecha de aprobación</label>
                  <input type="date" defaultValue="2025-03-25" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#1B2B4B] block mb-1.5">N° de resolución municipal <span className="text-slate-400 font-normal">(opcional)</span></label>
                  <input type="text" placeholder="Ej: RES-2025-0847" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]" />
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 text-slate-500" onClick={() => setShowApprovalModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => setShowApprovalModal(false)}>
                  Confirmar aprobación
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface TimelineStep {
  title: string;
  description: string;
  date?: string;
  done?: boolean;
  current?: boolean;
  pending?: boolean;
}

function getTimelineForStatus(status: ProjectStatus): TimelineStep[] {
  const steps: TimelineStep[] = [];

  if (status === "sin_comenzar") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "24 Mar 2025, 10:00", done: true });
    steps.push({ title: "Completar checklist", description: "Subí los documentos requeridos para armar el expediente", current: true });
    steps.push({ title: "Expediente listo", description: "Cuando todos los docs estén aprobados, se arma el expediente", pending: true });
    steps.push({ title: "Resolución", description: "Aprobación, observaciones o rechazo de la municipalidad", pending: true });
  } else if (status === "en_preparacion") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "18 Mar 2025, 09:15", done: true });
    steps.push({ title: "Subiendo documentos", description: "3 de 7 documentos críticos aprobados por la IA", date: "20 Mar 2025 — En curso", current: true });
    steps.push({ title: "Expediente completo", description: "Cuando todos los docs críticos estén aprobados, se arma el expediente", pending: true });
    steps.push({ title: "Resolución", description: "Aprobación, observaciones o rechazo de la municipalidad", pending: true });
  } else if (status === "listo") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "22 Mar 2025, 14:00", done: true });
    steps.push({ title: "Documentos aprobados", description: "Todos los documentos críticos fueron aprobados por la IA", date: "24 Mar 2025, 16:30", done: true });
    steps.push({ title: "Expediente listo", description: "Descargá el expediente y presentalo en la municipalidad", current: true });
    steps.push({ title: "Resolución", description: "Marcá como Aprobado, Observado o Rechazado según la respuesta", pending: true });
  } else if (status === "observado") {
    steps.push({ title: "Expediente armado", description: "Todos los documentos fueron aprobados y presentados", date: "05 Mar 2025", done: true });
    steps.push({ title: "Observaciones recibidas", description: "La municipalidad requiere correcciones en la documentación", date: "20 Mar 2025", current: true });
    steps.push({ title: "Corrección y re-presentación", description: "Corregí los documentos y volvé a preparar el expediente", pending: true });
  } else if (status === "aprobado") {
    steps.push({ title: "Expediente armado", description: "Todos los documentos aprobados por la IA", date: "10 Ene 2025", done: true });
    steps.push({ title: "Presentado en municipalidad", description: "Se entregó el expediente completo", date: "15 Ene 2025", done: true });
    steps.push({ title: "Proyecto aprobado", description: "La municipalidad aprobó el permiso", date: "10 Mar 2025", done: true });
  } else if (status === "rechazado") {
    steps.push({ title: "Expediente armado", description: "Todos los documentos aprobados por la IA", date: "20 Nov 2024", done: true });
    steps.push({ title: "Presentado en municipalidad", description: "Se entregó el expediente completo", date: "25 Nov 2024", done: true });
    steps.push({ title: "Proyecto rechazado", description: "La municipalidad rechazó el permiso. Motivo: incumplimiento de normativa de retiro lateral.", date: "28 Ene 2025", done: true });
  }

  return steps;
}

interface NextAction {
  label: string;
  icon: React.ReactNode;
  primary?: boolean;
}

function getNextActions(status: ProjectStatus): NextAction[] {
  switch (status) {
    case "sin_comenzar":
      return [{ label: "Completar checklist", icon: <FileText className="w-4 h-4 mr-2" />, primary: true }];
    case "en_preparacion":
      return [{ label: "Ver documentos", icon: <FileText className="w-4 h-4 mr-2" />, primary: true }];
    case "listo":
      return [
        { label: "Descargar expediente", icon: <Download className="w-4 h-4 mr-2" />, primary: true },
        { label: "Marcar como Aprobado", icon: <CheckCircle2 className="w-4 h-4 mr-2" /> },
        { label: "Marcar como Observado", icon: <MessageSquare className="w-4 h-4 mr-2" /> },
        { label: "Marcar como Rechazado", icon: <XCircle className="w-4 h-4 mr-2" /> },
      ];
    case "observado":
      return [
        { label: "Volver a En preparación", icon: <RotateCcw className="w-4 h-4 mr-2" />, primary: true },
      ];
    case "rechazado":
      return [
        { label: "Reabrir y corregir", icon: <RotateCcw className="w-4 h-4 mr-2" /> },
      ];
    default:
      return [];
  }
}
