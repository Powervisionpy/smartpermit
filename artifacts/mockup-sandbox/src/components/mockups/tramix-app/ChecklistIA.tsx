import React, { useState } from 'react';
import { 
  Home, 
  PlusCircle, 
  Folder, 
  CheckSquare, 
  Settings, 
  Bell, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  CircleDashed,
  ChevronDown,
  UploadCloud,
  Clock,
  DollarSign,
  BrainCircuit,
  FileText,
  Building,
  MapPin,
  ChevronRight,
  Download,
  ShieldAlert
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// Mock Data
const requirements = [
  {
    id: "req-1",
    title: "Plano de arquitectura (escala 1:100)",
    status: "completo",
  },
  {
    id: "req-2",
    title: "Plano de estructura",
    status: "completo",
  },
  {
    id: "req-3",
    title: "Plano sanitario",
    status: "error",
    errorDetail: "El plano no incluye la conexión a la red cloacal municipal. Requerido por Ordenanza 234/2019, Art. 15.",
  },
  {
    id: "req-4",
    title: "Memoria de cálculo estructural",
    status: "warning",
    errorDetail: "La memoria no especifica la resistencia del hormigón (f'c). Requisito del Código de Edificación, Cap. 4.",
  },
  {
    id: "req-5",
    title: "Certificado de no inundabilidad",
    status: "completo",
  },
  {
    id: "req-6",
    title: "Formulario A-1 Municipal",
    status: "completo",
    aiPreFilled: true,
  },
  {
    id: "req-7",
    title: "Pago de tasa municipal",
    status: "pendiente",
  },
  {
    id: "req-8",
    title: "Seguro de obra",
    status: "pendiente",
  }
];

export default function ChecklistIA() {
  const [activeTab, setActiveTab] = useState("checklist");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completo": return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case "error": return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case "pendiente": return <CircleDashed className="w-5 h-5 text-slate-300" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completo": return "border-emerald-200 bg-emerald-50";
      case "error": return "border-red-200 bg-red-50";
      case "warning": return "border-amber-200 bg-amber-50";
      case "pendiente": return "border-slate-200 bg-white";
      default: return "border-slate-200 bg-white";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completo": return "Completo";
      case "error": return "Error detectado";
      case "warning": return "Falta información";
      case "pendiente": return "Pendiente";
      default: return "";
    }
  };

  const getStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "completo": return "outline";
      case "error": return "destructive";
      case "warning": return "default"; // Will customize color
      case "pendiente": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1B2B4B] text-white flex flex-col border-r border-slate-800 shrink-0 hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Tramix</span>
          </div>

          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
              <Home className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
              <PlusCircle className="w-5 h-5" />
              <span className="font-medium">Nuevo Permiso</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
              <Folder className="w-5 h-5" />
              <span className="font-medium">Mis Trámites</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-blue-600/20 text-blue-400 font-medium">
              <CheckSquare className="w-5 h-5" />
              <span>Checklist IA</span>
            </a>
          </nav>
        </div>
        <div className="mt-auto p-6">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Configuración</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-96 hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar expedientes..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="w-px h-6 bg-slate-200"></div>
            <button className="flex items-center gap-2">
              <Avatar className="w-8 h-8 border border-slate-200">
                <AvatarFallback className="bg-blue-100 text-blue-700 font-medium">AR</AvatarFallback>
              </Avatar>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-slate-700 leading-none">Arq. Roberto</p>
                <p className="text-xs text-slate-500 mt-1">Estudio Z</p>
              </div>
            </button>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* Project Header */}
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-blue-600 to-blue-400"></div>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl font-bold text-slate-900">Edificio San Martín</h1>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-50">
                        <MapPin className="w-3 h-3 mr-1" /> Asunción
                      </Badge>
                      <Badge variant="outline" className="border-slate-200 text-slate-600">
                        Permiso de Construcción
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm mt-4">
                      <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 font-medium">
                        <BrainCircuit className="w-4 h-4" />
                        <span>IA 98% precisión</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-amber-600 font-medium bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Checklist generado — 2 errores detectados</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-slate-500">Expediente #ASU-2023-8942</span>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" />
                      Opciones
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Checklist */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Checklist de requisitos</h2>
                    <p className="text-sm text-slate-500 mt-1">Generado por IA · Actualizado hace 2 min</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-blue-600 gap-1.5">
                    <FileText className="w-4 h-4" />
                    Ver ordenanza
                  </Button>
                </div>

                <Accordion type="multiple" defaultValue={["req-3", "req-4"]} className="space-y-3">
                  {requirements.map((req) => (
                    <AccordionItem 
                      key={req.id} 
                      value={req.id} 
                      className={cn(
                        "border rounded-xl px-1 overflow-hidden transition-all",
                        getStatusColor(req.status),
                        req.status === 'error' || req.status === 'warning' ? "shadow-sm" : ""
                      )}
                    >
                      <AccordionTrigger className="px-4 py-4 hover:no-underline">
                        <div className="flex items-center gap-3 flex-1 text-left">
                          <div className="shrink-0 mt-0.5">
                            {getStatusIcon(req.status)}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-slate-900">{req.title}</div>
                          </div>
                          <div className="flex items-center gap-2 mr-4">
                            {req.aiPreFilled && (
                              <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200 text-xs hidden sm:inline-flex">
                                <BrainCircuit className="w-3 h-3 mr-1" />
                                Pre-llenado por IA
                              </Badge>
                            )}
                            <Badge 
                              variant={getStatusBadgeVariant(req.status)}
                              className={cn(
                                "capitalize text-xs font-medium w-32 justify-center hidden sm:inline-flex",
                                req.status === 'warning' ? "bg-amber-100 text-amber-800 hover:bg-amber-100 border-transparent" : "",
                                req.status === 'completo' ? "text-emerald-700 border-emerald-200" : ""
                              )}
                            >
                              {getStatusText(req.status)}
                            </Badge>
                          </div>
                        </div>
                      </AccordionTrigger>
                      
                      {(req.status === 'error' || req.status === 'warning') && (
                        <AccordionContent className="px-4 pb-4 pt-1">
                          <div className="ml-8 p-4 rounded-lg bg-white border border-slate-200 shadow-sm mt-2">
                            <div className="flex items-start gap-3">
                              <ShieldAlert className={cn(
                                "w-5 h-5 shrink-0 mt-0.5",
                                req.status === 'error' ? "text-red-500" : "text-amber-500"
                              )} />
                              <div>
                                <h4 className="font-semibold text-slate-900 mb-1">Análisis de IA:</h4>
                                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                                  {req.errorDetail}
                                </p>
                                <Button size="sm" className={cn(
                                  req.status === 'error' ? "bg-red-600 hover:bg-red-700" : "bg-amber-500 hover:bg-amber-600",
                                  "text-white gap-2"
                                )}>
                                  <UploadCloud className="w-4 h-4" />
                                  Corregir y re-subir
                                </Button>
                              </div>
                            </div>
                          </div>
                        </AccordionContent>
                      )}
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Right Column: Summary */}
              <div className="space-y-6">
                <Card className="border-slate-200 shadow-sm sticky top-6">
                  <CardHeader className="pb-4 border-b border-slate-100">
                    <CardTitle className="text-lg font-bold">Resumen del Expediente</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-semibold text-slate-700">Progreso</span>
                        <span className="text-2xl font-bold text-blue-600">75%</span>
                      </div>
                      <Progress value={75} className="h-2.5 bg-slate-100" />
                      <p className="text-xs text-slate-500 mt-2 font-medium">6 de 8 requisitos cumplidos</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm font-medium">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <span>2 errores que causarían rechazo</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-sm font-medium">
                        <CircleDashed className="w-5 h-5 shrink-0" />
                        <span>2 pendientes por completar</span>
                      </div>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Clock className="w-4 h-4" />
                          <span>Tiempo est. de aprobación</span>
                        </div>
                        <span className="font-semibold text-slate-900">~5 días hábiles</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                          <DollarSign className="w-4 h-4" />
                          <span>Estimación de costo</span>
                        </div>
                        <span className="font-semibold text-slate-900">Gs. 850.000 <span className="text-xs text-slate-500 font-normal">(tasa)</span></span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <div className="group relative">
                        <Button 
                          className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 opacity-50 cursor-not-allowed" 
                          disabled
                        >
                          Presentar expediente
                        </Button>
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          Corregí los 2 errores para continuar
                        </div>
                      </div>
                      
                      <Button variant="ghost" className="w-full mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 gap-2">
                        <Download className="w-4 h-4" />
                        Descargar checklist PDF
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}