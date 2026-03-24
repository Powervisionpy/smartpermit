import React from "react";
import {
  Home,
  PlusCircle,
  Folder,
  CheckSquare,
  Settings,
  Bell,
  Search,
  Menu,
  CheckCircle2,
  Clock,
  CircleDashed,
  FileText,
  MessageCircle,
  MapPin,
  Calendar,
  Building,
  User,
  ExternalLink,
  ChevronRight,
  Download
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

// Colors defined in requirements
// Primary navy: #1B2B4B, Electric blue accent: #2563EB, Success green: #10B981, Warning amber: #F59E0B, Error red: #EF4444

export default function Seguimiento() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1B2B4B] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? "w-64" : "w-20"
        } bg-white border-r border-[#E5E7EB] flex flex-col transition-all duration-300 z-20 hidden md:flex`}
      >
        <div className="h-16 flex items-center px-6 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2">
            <div className="bg-[#2563EB] w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              T
            </div>
            {isSidebarOpen && <span className="font-bold text-xl tracking-tight">Tramix</span>}
          </div>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          <SidebarItem icon={<Home size={20} />} label="Dashboard" isOpen={isSidebarOpen} />
          <SidebarItem icon={<PlusCircle size={20} />} label="Nuevo Permiso" isOpen={isSidebarOpen} />
          <SidebarItem icon={<Folder size={20} />} label="Mis Trámites" isOpen={isSidebarOpen} active />
          <SidebarItem icon={<CheckSquare size={20} />} label="Checklist IA" isOpen={isSidebarOpen} />
          <SidebarItem icon={<Settings size={20} />} label="Configuración" isOpen={isSidebarOpen} />
        </nav>

        <div className="p-4 border-t border-[#E5E7EB]">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && "justify-center"}`}>
            <Avatar className="h-9 w-9 border border-[#E5E7EB]">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Arq. Martinez" />
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            {isSidebarOpen && (
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#1B2B4B]">Arq. Martinez</span>
                <span className="text-xs text-muted-foreground">Estudio MM</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
            
            <div className="hidden md:flex items-center text-sm text-muted-foreground">
              <span className="hover:text-[#1B2B4B] cursor-pointer">Mis Trámites</span>
              <ChevronRight className="h-4 w-4 mx-1" />
              <span className="hover:text-[#1B2B4B] cursor-pointer">Asunción</span>
              <ChevronRight className="h-4 w-4 mx-1" />
              <span className="font-medium text-[#1B2B4B]">ASU-2025-00847</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-[#1B2B4B]">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full"></span>
            </Button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Header Section */}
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
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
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
                <Progress value={65} className="h-2 bg-[#E5E7EB]" style={{ '--tw-bg-opacity': 1, backgroundColor: 'hsl(var(--secondary))' } as any}>
                  {/* Since we can't easily override the inline styles of the shadcn Progress without changing the component, we'll let it use primary which is dark navy, or we can use custom styles */}
                </Progress>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Timeline */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
                  <CardHeader className="bg-white border-b border-[#E5E7EB] pb-4">
                    <CardTitle className="text-lg font-bold text-[#1B2B4B]">Historial del trámite</CardTitle>
                    <CardDescription>Seguimiento detallado de todas las etapas</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="relative pl-8 space-y-8">
                      {/* Timeline line */}
                      <div className="absolute top-4 bottom-4 left-[15px] w-[2px] bg-gradient-to-b from-[#1B2B4B] via-[#2563EB] to-[#E5E7EB]"></div>

                      {/* Step 1: Done */}
                      <div className="relative">
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CheckCircle2 className="w-6 h-6 text-[#10B981] bg-white" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-semibold text-[#1B2B4B]">Expediente presentado</h3>
                            <span className="text-sm text-muted-foreground">20 Mar 2025, 08:30</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Se presentó el expediente completo en Mesa de Entrada. N° de expediente: ASU-2025-00847
                          </p>
                        </div>
                      </div>

                      {/* Step 2: Done */}
                      <div className="relative">
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CheckCircle2 className="w-6 h-6 text-[#10B981] bg-white" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-semibold text-[#1B2B4B]">Asignado a revisor</h3>
                            <span className="text-sm text-muted-foreground">21 Mar 2025, 10:15</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            El expediente fue asignado al Arq. Carlos Méndez, Dept. de Obras Privadas
                          </p>
                        </div>
                      </div>

                      {/* Step 3: Current */}
                      <div className="relative bg-blue-50/50 -mx-4 p-4 rounded-xl border border-blue-100">
                        <div className="absolute -left-[23px] top-[18px]">
                          <div className="w-3 h-3 bg-[#2563EB] rounded-full ring-4 ring-[#2563EB]/20 animate-pulse"></div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-semibold text-[#2563EB]">Revisión de documentación</h3>
                            <span className="text-sm text-[#2563EB]/80 font-medium">24 Mar 2025 — Actual</span>
                          </div>
                          <p className="text-sm text-[#1B2B4B]">
                            El revisor está verificando la documentación técnica. Tiempo estimado: 3-5 días hábiles.
                          </p>
                        </div>
                      </div>

                      {/* Step 4: Future */}
                      <div className="relative">
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CircleDashed className="w-6 h-6 text-[#9CA3AF] bg-white" />
                        </div>
                        <div className="flex flex-col gap-1 opacity-60">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-medium text-[#4B5563]">Inspección técnica</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Inspección programada del terreno
                          </p>
                        </div>
                      </div>

                      {/* Step 5: Future */}
                      <div className="relative">
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CircleDashed className="w-6 h-6 text-[#9CA3AF] bg-white" />
                        </div>
                        <div className="flex flex-col gap-1 opacity-60">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-medium text-[#4B5563]">Resolución</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Emisión de la resolución municipal
                          </p>
                        </div>
                      </div>

                      {/* Step 6: Future */}
                      <div className="relative">
                        <div className="absolute -left-[39px] bg-white p-1 rounded-full">
                          <CircleDashed className="w-6 h-6 text-[#9CA3AF] bg-white" />
                        </div>
                        <div className="flex flex-col gap-1 opacity-60">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-base font-medium text-[#4B5563]">Permiso emitido</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Retiro del permiso aprobado
                          </p>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Info Panel */}
              <div className="space-y-6">
                
                {/* Datos del expediente */}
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
                        <span className="text-muted-foreground text-xs">N° Expediente</span>
                        <span className="font-medium text-[#1B2B4B]">ASU-2025-00847</span>
                      </div>
                      <div className="col-span-1 flex flex-col gap-1">
                        <span className="text-muted-foreground text-xs">Municipio</span>
                        <span className="font-medium text-[#1B2B4B]">Asunción</span>
                      </div>
                      <div className="col-span-1 flex flex-col gap-1">
                        <span className="text-muted-foreground text-xs">Superficie</span>
                        <span className="font-medium text-[#1B2B4B]">850 m²</span>
                      </div>
                      <div className="col-span-2 flex flex-col gap-1">
                        <span className="text-muted-foreground text-xs">Tipo</span>
                        <span className="font-medium text-[#1B2B4B]">Permiso de Construcción</span>
                      </div>
                      <div className="col-span-2 flex flex-col gap-1">
                        <span className="text-muted-foreground text-xs">Revisor Asignado</span>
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

                {/* Próximos pasos */}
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

                {/* Documentos */}
                <Card className="border-[#E5E7EB] shadow-sm">
                  <CardHeader className="bg-[#F8F9FA] border-b border-[#E5E7EB] pb-3 pt-4 px-5 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm font-semibold text-[#1B2B4B]">Documentos presentados</CardTitle>
                    <Badge variant="secondary" className="font-normal text-xs">{6}</Badge>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-[#E5E7EB]">
                      <DocumentItem name="Plano de arquitectura.pdf" />
                      <DocumentItem name="Plano de estructura.pdf" />
                      <DocumentItem name="Plano sanitario (v2).pdf" />
                      <DocumentItem name="Memoria de cálculo.pdf" />
                      <DocumentItem name="Formulario A-1.pdf" />
                      <DocumentItem name="Seguro de obra.pdf" />
                    </div>
                  </CardContent>
                </Card>

                {/* Ayuda */}
                <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 h-12 shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                  Contactar soporte por WhatsApp
                </Button>

              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, isOpen, active = false }: { icon: React.ReactNode, label: string, isOpen: boolean, active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
        active 
          ? "bg-[#2563EB]/10 text-[#2563EB] font-medium" 
          : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1B2B4B]"
      }`}
    >
      <div className={`${active ? "text-[#2563EB]" : "text-muted-foreground"}`}>
        {icon}
      </div>
      {isOpen && <span>{label}</span>}
    </div>
  );
}

function DocumentItem({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-[#F8F9FA] transition-colors group">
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
  );
}
