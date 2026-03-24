import {
  CheckCircle2,
  Clock,
  CircleDashed,
  FileText,
  MessageCircle,
  MapPin,
  Calendar,
  Building,
  ExternalLink,
  Download,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import AppLayout from "@/components/AppLayout";

export default function Seguimiento() {
  return (
    <AppLayout
      title="Seguimiento"
      breadcrumbs={[
        { label: "Mis Trámites", href: "/seguimiento" },
        { label: "Asunción" },
        { label: "ASU-2025-00847" },
      ]}
    >
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#1B2B4B]">Edificio San Martín</h1>
                  <Badge variant="outline" className="bg-[#FEF3C7] text-[#D97706] border-[#FDE68A] hover:bg-[#FEF3C7]">
                    <Clock className="w-3 h-3 mr-1" />
                    En revisión municipal
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Asunción
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Presentado el 20 Mar 2025
                  </div>
                  <div className="flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    Permiso de Construcción
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="gap-2 text-[#1B2B4B]">
                  <Download className="w-4 h-4" />
                  Comprobante
                </Button>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-[#1B2B4B]">Progreso general del trámite</span>
                <span className="text-sm font-bold text-[#2563EB]">65%</span>
              </div>
              <Progress value={65} className="h-2 bg-[#E5E7EB]" />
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

                    <div className="relative">
                      <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                        <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-base font-semibold text-[#1B2B4B]">Expediente presentado</h3>
                          <span className="text-sm text-slate-500">20 Mar 2025, 08:30</span>
                        </div>
                        <p className="text-sm text-slate-500">Se presentó el expediente completo en Mesa de Entrada. N° de expediente: ASU-2025-00847</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                        <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-base font-semibold text-[#1B2B4B]">Asignado a revisor</h3>
                          <span className="text-sm text-slate-500">21 Mar 2025, 10:15</span>
                        </div>
                        <p className="text-sm text-slate-500">El expediente fue asignado al Arq. Carlos Méndez, Dept. de Obras Privadas</p>
                      </div>
                    </div>

                    <div className="relative bg-blue-50/50 -mx-4 p-4 rounded-xl border border-blue-100">
                      <div className="absolute -left-[23px] top-[18px]">
                        <div className="w-3 h-3 bg-[#2563EB] rounded-full ring-4 ring-[#2563EB]/20 animate-pulse" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-base font-semibold text-[#2563EB]">Revisión de documentación</h3>
                          <span className="text-sm text-[#2563EB]/80 font-medium">24 Mar 2025 — Actual</span>
                        </div>
                        <p className="text-sm text-[#1B2B4B]">El revisor está verificando la documentación técnica. Tiempo estimado: 3-5 días hábiles.</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                        <CircleDashed className="w-6 h-6 text-[#9CA3AF]" />
                      </div>
                      <div className="flex flex-col gap-1 opacity-60">
                        <h3 className="text-base font-medium text-[#4B5563]">Inspección técnica</h3>
                        <p className="text-sm text-slate-500">Inspección programada del terreno</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                        <CircleDashed className="w-6 h-6 text-[#9CA3AF]" />
                      </div>
                      <div className="flex flex-col gap-1 opacity-60">
                        <h3 className="text-base font-medium text-[#4B5563]">Resolución</h3>
                        <p className="text-sm text-slate-500">Emisión de la resolución municipal</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                        <CircleDashed className="w-6 h-6 text-[#9CA3AF]" />
                      </div>
                      <div className="flex flex-col gap-1 opacity-60">
                        <h3 className="text-base font-medium text-[#4B5563]">Permiso emitido</h3>
                        <p className="text-sm text-slate-500">Retiro del permiso aprobado</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">N° Expediente</span>
                      <span className="font-medium text-[#1B2B4B]">ASU-2025-00847</span>
                    </div>
                    <div className="col-span-1 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Municipio</span>
                      <span className="font-medium text-[#1B2B4B]">Asunción</span>
                    </div>
                    <div className="col-span-1 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Superficie</span>
                      <span className="font-medium text-[#1B2B4B]">850 m²</span>
                    </div>
                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Tipo</span>
                      <span className="font-medium text-[#1B2B4B]">Permiso de Construcción</span>
                    </div>
                    <div className="col-span-2 flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Revisor Asignado</span>
                      <div className="flex items-center gap-2 mt-1">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">CM</AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-[#1B2B4B]">Arq. Carlos Méndez</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#E5E7EB] shadow-sm bg-blue-50/50 border-blue-100">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-[#1B2B4B] mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2563EB]" />
                    Próximos pasos
                  </h3>
                  <ul className="space-y-2 text-sm text-[#1B2B4B]">
                    <li className="flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                      <span>Revisión en curso — estimado 3 días</span>
                    </li>
                    <li className="flex gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                      <span>Si se requiere corrección, serás notificado por email y WhatsApp</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader className="bg-[#F8F9FA] border-b border-[#E5E7EB] pb-3 pt-4 px-5 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-[#1B2B4B]">Documentos presentados</CardTitle>
                  <Badge variant="secondary" className="font-normal text-xs">6</Badge>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-[#E5E7EB]">
                    {["Plano de arquitectura.pdf", "Plano de estructura.pdf", "Plano sanitario (v2).pdf", "Memoria de cálculo.pdf", "Formulario A-1.pdf", "Seguro de obra.pdf"].map((name) => (
                      <div key={name} className="flex items-center justify-between p-4 hover:bg-[#F8F9FA] transition-colors group">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="p-2 bg-blue-50 rounded text-[#2563EB] shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-[#1B2B4B] truncate">{name}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                          Ver
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 h-12 shadow-sm">
                <MessageCircle className="w-5 h-5" />
                Contactar soporte por WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
