import {
  PlusCircle,
  ChevronRight,
  Upload,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Activity,
  MapPin,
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

const activePermits = [
  {
    id: "TRM-001",
    project: "Edificio Palma 340",
    municipality: "Asunción",
    type: "Construcción",
    status: "En revisión",
    statusColor: "warning" as const,
    progress: 65,
    date: "15 Mar 2025",
  },
  {
    id: "TRM-002",
    project: "Local Comercial Luque",
    municipality: "Luque",
    type: "Habilitación",
    status: "Checklist listo",
    statusColor: "info" as const,
    progress: 40,
    date: "18 Mar 2025",
  },
  {
    id: "TRM-003",
    project: "Casa Flia. Benítez",
    municipality: "Fernando de la Mora",
    type: "Ampliación",
    status: "Aprobado",
    statusColor: "success" as const,
    progress: 100,
    date: "10 Mar 2025",
  },
  {
    id: "TRM-004",
    project: "Depósito Industrial Norte",
    municipality: "San Lorenzo",
    type: "Construcción",
    status: "Observado",
    statusColor: "destructive" as const,
    progress: 25,
    date: "05 Mar 2025",
  },
];

export default function Dashboard() {
  return (
    <AppLayout title="Dashboard">
      <div className="flex-1 space-y-6 p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1B2B4B]">Buenos días, María</h1>
          <p className="text-slate-500 mt-1">Tenés 3 trámites activos y 1 alerta pendiente</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Trámites Activos" value="3" icon={<Activity className="h-5 w-5 text-[#2563EB]" />} trend="+1 este mes" />
          <StatCard title="Aprobados este mes" value="7" icon={<CheckCircle2 className="h-5 w-5 text-[#10B981]" />} trend="↑ 12% vs mes anterior" />
          <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500">Tasa de aprobación</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#10B981]/10">
                  <FileText className="h-5 w-5 text-[#10B981]" />
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#1B2B4B] mb-2">94%</div>
                <Progress value={94} className="h-1.5 bg-slate-100" />
              </div>
            </CardContent>
          </Card>
          <StatCard title="Horas ahorradas" value="35 hs" icon={<Clock className="h-5 w-5 text-[#1B2B4B]" />} trend="Gracias a IA de Smartpermit" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-white px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-[#1B2B4B]">Trámites en curso</CardTitle>
                    <CardDescription>Seguimiento en tiempo real de tus gestiones</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 text-[#2563EB] border-[#2563EB]/20 bg-[#2563EB]/5 hover:bg-[#2563EB]/10">
                    Ver todos
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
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
                    {activePermits.map((permit) => (
                      <TableRow key={permit.id} className="border-b-slate-100 hover:bg-slate-50/50">
                        <TableCell className="py-4">
                          <div className="font-medium text-[#1B2B4B]">{permit.project}</div>
                          <div className="text-xs text-slate-500">{permit.id} • {permit.date}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" />
                            {permit.municipality}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">{permit.type}</TableCell>
                        <TableCell>
                          <StatusBadge status={permit.status} color={permit.statusColor} />
                        </TableCell>
                        <TableCell className="w-[140px]">
                          <div className="flex items-center gap-2">
                            <Progress
                              value={permit.progress}
                              className="h-1.5 flex-1 bg-slate-100"
                            />
                            <span className="text-xs font-medium text-slate-500 w-8">{permit.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Link href="/seguimiento">
                            <Button variant="ghost" size="sm" className="text-[#2563EB] hover:text-[#1d4ed8] hover:bg-blue-50 h-8 px-2 font-medium">
                              Ver detalle <ChevronRight className="ml-1 h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
              <CardHeader className="pb-3 px-5 pt-5">
                <CardTitle className="text-base font-semibold text-[#1B2B4B]">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5 flex flex-col gap-3">
                <Link href="/nuevo-permiso">
                  <Button className="w-full justify-start bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-medium shadow-sm">
                    <PlusCircle className="mr-2 h-4 w-4" /> Nuevo trámite
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start border-slate-200 text-[#1B2B4B] hover:bg-slate-50">
                  <Upload className="mr-2 h-4 w-4" /> Subir documento
                </Button>
              </CardContent>
            </Card>

            <Card className="border-[#E5E7EB] shadow-sm rounded-xl">
              <CardHeader className="pb-3 px-5 pt-5 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold text-[#1B2B4B]">Alertas</CardTitle>
                <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100 border-transparent px-1.5 font-bold">1</Badge>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <div className="flex flex-col gap-3">
                  <div className="rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-3 flex gap-3 items-start">
                    <AlertTriangle className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#92400e]">Vence plazo: Edificio Palma 340</p>
                      <p className="text-xs text-[#b45309] mt-1">Presentar plano sanitario antes del 28 Mar</p>
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#2563EB]/20 bg-[#2563EB]/5 p-3 flex gap-3 items-start">
                    <FileText className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#1e40af]">Nuevo requisito</p>
                      <p className="text-xs text-[#3b82f6] mt-1">Municipalidad de Luque actualizó formulario A-12</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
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

function StatusBadge({ status, color }: { status: string; color: "success" | "warning" | "destructive" | "info" }) {
  const variants = {
    success: "bg-[#10B981]/15 text-[#047857] hover:bg-[#10B981]/15 border-transparent",
    warning: "bg-[#F59E0B]/15 text-[#B45309] hover:bg-[#F59E0B]/15 border-transparent",
    destructive: "bg-[#EF4444]/15 text-[#B91C1C] hover:bg-[#EF4444]/15 border-transparent",
    info: "bg-[#2563EB]/10 text-[#1D4ED8] hover:bg-[#2563EB]/10 border-transparent",
  };
  return (
    <Badge variant="outline" className={cn("font-medium", variants[color])}>
      {status}
    </Badge>
  );
}
