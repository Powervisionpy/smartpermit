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
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AppLayout from "@/components/AppLayout";
import { cn } from "@/lib/utils";

type ProjectStatus =
  | "borrador"
  | "en_preparacion"
  | "listo"
  | "presentado"
  | "en_tramite"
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
}

const statusConfig: Record<ProjectStatus, { label: string; bgColor: string }> = {
  borrador: { label: "Borrador", bgColor: "bg-slate-100 text-slate-600 border-slate-200" },
  en_preparacion: { label: "En preparación", bgColor: "bg-[#2563EB]/10 text-[#1D4ED8] border-[#2563EB]/20" },
  listo: { label: "Listo para presentar", bgColor: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  presentado: { label: "Presentado", bgColor: "bg-[#1B2B4B]/10 text-[#1B2B4B] border-[#1B2B4B]/20" },
  en_tramite: { label: "En trámite", bgColor: "bg-violet-50 text-violet-700 border-violet-200" },
  observado: { label: "Observado", bgColor: "bg-orange-50 text-orange-700 border-orange-200" },
  aprobado: { label: "Aprobado", bgColor: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  rechazado: { label: "Rechazado", bgColor: "bg-red-50 text-red-700 border-red-200" },
};

const actionLabels: Record<ProjectStatus, string> = {
  borrador: "Completar checklist",
  en_preparacion: "Ver documentos",
  listo: "Descargar expediente",
  presentado: "Actualizar estado",
  en_tramite: "Ver seguimiento",
  observado: "Ver observaciones",
  aprobado: "Ver historial",
  rechazado: "Ver detalle",
};

const allProjects: ProjectItem[] = [
  { id: "TRM-001", project: "Edificio Palma 340", municipality: "Asunción", type: "Construcción", status: "en_tramite", progress: 100, dateCreated: "15 Mar 2025", expediente: "ASU-2025-00847" },
  { id: "TRM-002", project: "Local Comercial Luque", municipality: "Luque", type: "Habilitación", status: "en_preparacion", progress: 45, dateCreated: "18 Mar 2025" },
  { id: "TRM-004", project: "Depósito Industrial Norte", municipality: "San Lorenzo", type: "Construcción", status: "observado", progress: 100, dateCreated: "05 Mar 2025", expediente: "SLO-2025-00312" },
  { id: "TRM-005", project: "Casa Rodríguez", municipality: "Asunción", type: "Ampliación", status: "listo", progress: 100, dateCreated: "22 Mar 2025" },
  { id: "TRM-006", project: "Oficina Central Lambaré", municipality: "Asunción", type: "Habilitación", status: "borrador", progress: 0, dateCreated: "24 Mar 2025" },
  { id: "TRM-003", project: "Casa Flia. Benítez", municipality: "Fernando de la Mora", type: "Ampliación", status: "aprobado", progress: 100, dateCreated: "10 Ene 2025", dateClosed: "10 Mar 2025", expediente: "FDM-2025-00198" },
  { id: "TRM-007", project: "Galpón Industrial Sur", municipality: "San Lorenzo", type: "Construcción", status: "aprobado", progress: 100, dateCreated: "05 Dic 2024", dateClosed: "15 Feb 2025", expediente: "SLO-2024-01102" },
  { id: "TRM-008", project: "Consultorio Médico Luque", municipality: "Luque", type: "Habilitación", status: "rechazado", progress: 100, dateCreated: "20 Nov 2024", dateClosed: "28 Ene 2025", expediente: "LUQ-2024-00745" },
];

const activeStatuses: ProjectStatus[] = ["borrador", "en_preparacion", "listo", "presentado", "en_tramite", "observado"];
const historyStatuses: ProjectStatus[] = ["aprobado", "rechazado"];

type Tab = "activos" | "historial";

type DetailView = "list" | "detail";

export default function Seguimiento() {
  const [tab, setTab] = useState<Tab>("activos");
  const [view, setView] = useState<DetailView>("list");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const activeProjects = allProjects.filter(p => activeStatuses.includes(p.status));
  const historyProjects = allProjects.filter(p => historyStatuses.includes(p.status));
  const currentList = tab === "activos" ? activeProjects : historyProjects;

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

  return (
    <AppLayout title="Seguimiento">
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1B2B4B]">Mis Trámites</h1>
            <p className="text-slate-500 mt-1">Todos tus proyectos de permisos en un solo lugar</p>
          </div>

          <div className="flex gap-1 border-b border-slate-200">
            <button
              onClick={() => setTab("activos")}
              className={cn(
                "px-4 py-2.5 text-sm font-medium transition-colors relative",
                tab === "activos"
                  ? "text-[#2563EB]"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              Activos
              <Badge variant="secondary" className="ml-2 bg-[#2563EB]/10 text-[#2563EB] border-transparent text-xs px-1.5">{activeProjects.length}</Badge>
              {tab === "activos" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-t" />}
            </button>
            <button
              onClick={() => setTab("historial")}
              className={cn(
                "px-4 py-2.5 text-sm font-medium transition-colors relative",
                tab === "historial"
                  ? "text-[#2563EB]"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              Historial
              <Badge variant="secondary" className="ml-2 bg-slate-100 text-slate-500 border-transparent text-xs px-1.5">{historyProjects.length}</Badge>
              {tab === "historial" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-t" />}
            </button>
          </div>

          <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden">
            <CardContent className="p-0">
              {tab === "activos" ? (
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="border-b-slate-100 hover:bg-transparent">
                      <TableHead className="font-medium text-slate-500 py-3">Proyecto</TableHead>
                      <TableHead className="font-medium text-slate-500">Municipio</TableHead>
                      <TableHead className="font-medium text-slate-500">Tipo</TableHead>
                      <TableHead className="font-medium text-slate-500">Estado</TableHead>
                      <TableHead className="font-medium text-slate-500">Progreso</TableHead>
                      <TableHead className="text-right font-medium text-slate-500">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeProjects.map((p) => {
                      const config = statusConfig[p.status];
                      return (
                        <TableRow key={p.id} className="border-b-slate-100 hover:bg-slate-50/50 cursor-pointer" onClick={() => openDetail(p)}>
                          <TableCell className="py-4">
                            <div className="font-medium text-[#1B2B4B]">{p.project}</div>
                            <div className="text-xs text-slate-500">{p.id} · {p.dateCreated}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                              <MapPin className="h-3.5 w-3.5 text-slate-400" />
                              {p.municipality}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">{p.type}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={cn("font-medium text-xs", config.bgColor)}>
                              {config.label}
                            </Badge>
                          </TableCell>
                          <TableCell className="w-[140px]">
                            <div className="flex items-center gap-2">
                              <Progress value={p.progress} className="h-1.5 flex-1 bg-slate-100" />
                              <span className="text-xs font-medium text-slate-500 w-8">{p.progress}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" className="text-[#2563EB] hover:text-[#1d4ed8] hover:bg-blue-50 h-8 px-2 font-medium text-xs" onClick={(e) => { e.stopPropagation(); openDetail(p); }}>
                              {actionLabels[p.status]} <ChevronRight className="ml-1 h-3.5 w-3.5" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              ) : (
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="border-b-slate-100 hover:bg-transparent">
                      <TableHead className="font-medium text-slate-500 py-3">Proyecto</TableHead>
                      <TableHead className="font-medium text-slate-500">Municipio</TableHead>
                      <TableHead className="font-medium text-slate-500">Tipo</TableHead>
                      <TableHead className="font-medium text-slate-500">Resultado</TableHead>
                      <TableHead className="font-medium text-slate-500">Período</TableHead>
                      <TableHead className="text-right font-medium text-slate-500">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyProjects.map((p) => {
                      const config = statusConfig[p.status];
                      return (
                        <TableRow key={p.id} className="border-b-slate-100 hover:bg-slate-50/50">
                          <TableCell className="py-4">
                            <div className="font-medium text-[#1B2B4B]">{p.project}</div>
                            <div className="text-xs text-slate-500">{p.id} · {p.expediente}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                              <MapPin className="h-3.5 w-3.5 text-slate-400" />
                              {p.municipality}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">{p.type}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={cn("font-medium text-xs", config.bgColor)}>
                              {p.status === "aprobado" ? "✓ Aprobado" : "✗ Rechazado"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-xs text-slate-500">
                              <div>{p.dateCreated}</div>
                              <div className="text-slate-400">→ {p.dateClosed}</div>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="sm" className="text-[#2563EB] hover:bg-blue-50 h-8 px-2 text-xs" onClick={() => openDetail(p)}>
                                <Eye className="w-3.5 h-3.5 mr-1" /> Ver detalle
                              </Button>
                              {showDeleteConfirm === p.id ? (
                                <div className="flex items-center gap-1">
                                  <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 h-7 px-2 text-[11px]" onClick={() => setShowDeleteConfirm(null)}>
                                    Confirmar
                                  </Button>
                                  <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-50 h-7 px-2 text-[11px]" onClick={() => setShowDeleteConfirm(null)}>
                                    No
                                  </Button>
                                </div>
                              ) : (
                                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-600 hover:bg-red-50 h-8 px-2" onClick={() => setShowDeleteConfirm(p.id)}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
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
      <div className="max-w-6xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-[#1B2B4B] -ml-2 mb-2" onClick={onBack}>
          ← Volver a Mis Trámites
        </Button>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-[#1B2B4B]">{project.project}</h1>
                <Badge variant="outline" className={cn("font-medium", config.bgColor)}>
                  {config.label}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {project.municipality}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Creado {project.dateCreated}
                </div>
                <div className="flex items-center gap-1">
                  <Building className="w-4 h-4" />
                  {project.type}
                </div>
                {project.expediente && (
                  <div className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    Exp. {project.expediente}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {(project.status === "listo" || project.status === "presentado") && (
                <Button variant="outline" className="gap-2 text-[#1B2B4B]">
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
              <Card className="border-orange-200 shadow-sm bg-orange-50/50">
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
                      <span className="text-xs bg-[#2563EB] text-white px-1.5 py-0.5 rounded font-bold">IA</span>
                      Sugerencia de Smartpermit
                    </p>
                    <p className="text-slate-600">Corregí el plano eléctrico (doc. 4) y actualizá el plano sanitario (doc. 3). Después volvé a "En preparación" para re-analizar.</p>
                  </div>
                  <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100 w-full">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Volver a En preparación para corregir
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm">
              <CardHeader className="bg-[#F8F9FA] border-b border-[#E5E7EB] pb-3 pt-4 px-5">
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
                      <span className="font-medium text-[#1B2B4B]">{project.expediente}</span>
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
              <Card className="border-[#E5E7EB] shadow-sm bg-blue-50/50 border-blue-100">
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
                          if (action.label.includes("Aprobado")) setShowApprovalModal(true);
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

            <Card className="border-[#E5E7EB] shadow-sm">
              <CardHeader className="bg-[#F8F9FA] border-b border-[#E5E7EB] pb-3 pt-4 px-5 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-semibold text-[#1B2B4B]">Documentos</CardTitle>
                <Badge variant="secondary" className="font-normal text-xs">6</Badge>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-[#E5E7EB]">
                  {["Plano de arquitectura.pdf", "Plano de estructura.pdf", "Plano sanitario.pdf", "Memoria de cálculo.pdf", "Formulario A-1.pdf", "Seguro de obra.pdf"].map((name) => (
                    <div key={name} className="flex items-center justify-between p-3.5 hover:bg-[#F8F9FA] transition-colors group">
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

  if (status === "borrador") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "24 Mar 2025, 10:00", done: true });
    steps.push({ title: "Completar checklist", description: "Subí los documentos requeridos para armar el expediente", current: true });
    steps.push({ title: "Presentar en municipalidad", description: "Descargá y presentá el expediente completo", pending: true });
    steps.push({ title: "Resolución", description: "Esperá la respuesta de la municipalidad", pending: true });
  } else if (status === "en_preparacion") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "18 Mar 2025, 09:15", done: true });
    steps.push({ title: "Subiendo documentos", description: "3 de 7 documentos críticos aprobados por la IA", date: "20 Mar 2025 — En curso", current: true });
    steps.push({ title: "Expediente completo", description: "Cuando todos los docs críticos estén aprobados, se arma el expediente", pending: true });
    steps.push({ title: "Presentación y seguimiento", description: "Presentá en la municipalidad y hacé seguimiento", pending: true });
  } else if (status === "listo") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto en la plataforma", date: "22 Mar 2025, 14:00", done: true });
    steps.push({ title: "Documentos aprobados", description: "Todos los documentos críticos fueron aprobados por la IA", date: "24 Mar 2025, 16:30", done: true });
    steps.push({ title: "Expediente listo", description: "Descargá el expediente y presentalo en la municipalidad", current: true });
    steps.push({ title: "Seguimiento post-presentación", description: "Actualizá el estado cuando lo presentes", pending: true });
  } else if (status === "presentado") {
    steps.push({ title: "Proyecto creado", description: "Se creó el proyecto", date: "15 Mar 2025", done: true });
    steps.push({ title: "Expediente armado", description: "Todos los documentos aprobados", date: "18 Mar 2025", done: true });
    steps.push({ title: "Expediente presentado", description: "Presentado en Mesa de Entrada de la municipalidad", date: "20 Mar 2025, 08:30", done: true });
    steps.push({ title: "Esperando respuesta", description: "Actualizá cuando recibas novedades de la municipalidad", current: true });
  } else if (status === "en_tramite") {
    steps.push({ title: "Expediente presentado", description: "Se presentó en Mesa de Entrada. Exp: ASU-2025-00847", date: "15 Mar 2025, 08:30", done: true });
    steps.push({ title: "Asignado a revisor", description: "El expediente fue asignado al Dept. de Obras Privadas", date: "16 Mar 2025, 10:15", done: true });
    steps.push({ title: "En revisión", description: "Esperando respuesta de la municipalidad", date: "18 Mar 2025 — En curso", current: true });
    steps.push({ title: "Resolución", description: "Aprobación, observaciones o rechazo", pending: true });
  } else if (status === "observado") {
    steps.push({ title: "Expediente presentado", description: "Presentado en la municipalidad", date: "05 Mar 2025", done: true });
    steps.push({ title: "En revisión municipal", description: "Revisión por el departamento correspondiente", date: "06 - 18 Mar 2025", done: true });
    steps.push({ title: "Observaciones recibidas", description: "La municipalidad requiere correcciones en la documentación", date: "20 Mar 2025", current: true });
    steps.push({ title: "Corrección y re-presentación", description: "Corregí los documentos y volvé a presentar", pending: true });
  } else if (status === "aprobado") {
    steps.push({ title: "Expediente presentado", description: "Presentado en la municipalidad", date: "10 Ene 2025", done: true });
    steps.push({ title: "Revisión municipal", description: "Revisado por el departamento correspondiente", date: "15 Ene - 28 Feb 2025", done: true });
    steps.push({ title: "Proyecto aprobado", description: "La municipalidad aprobó el permiso", date: "10 Mar 2025", done: true });
  } else if (status === "rechazado") {
    steps.push({ title: "Expediente presentado", description: "Presentado en la municipalidad", date: "20 Nov 2024", done: true });
    steps.push({ title: "Revisión municipal", description: "Revisado por el departamento correspondiente", date: "25 Nov 2024 - 20 Ene 2025", done: true });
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
    case "borrador":
      return [{ label: "Completar checklist", icon: <FileText className="w-4 h-4 mr-2" />, primary: true }];
    case "en_preparacion":
      return [{ label: "Ver documentos", icon: <FileText className="w-4 h-4 mr-2" />, primary: true }];
    case "listo":
      return [
        { label: "Descargar expediente", icon: <Download className="w-4 h-4 mr-2" />, primary: true },
        { label: "Marcar como Presentado", icon: <ArrowRight className="w-4 h-4 mr-2" /> },
      ];
    case "presentado":
      return [
        { label: "Marcar como En trámite", icon: <ArrowRight className="w-4 h-4 mr-2" />, primary: true },
      ];
    case "en_tramite":
      return [
        { label: "Marcar como Aprobado", icon: <CheckCircle2 className="w-4 h-4 mr-2" />, primary: true },
        { label: "Cargar observaciones", icon: <MessageSquare className="w-4 h-4 mr-2" /> },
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
