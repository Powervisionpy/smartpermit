import React, { useState } from "react";
import { 
  Home, 
  PlusCircle, 
  Folder, 
  CheckSquare, 
  Settings, 
  Bell, 
  UploadCloud, 
  CheckCircle2, 
  Search,
  Building
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function NuevoPermiso() {
  const [activeStep, setActiveStep] = useState(1);
  
  const steps = [
    { id: 1, name: "Datos del proyecto" },
    { id: 2, name: "Requisitos municipales" },
    { id: 3, name: "Documentos" },
    { id: 4, name: "Revisión y envío" }
  ];

  return (
    <div className="flex min-h-screen w-full bg-[#F8F9FA] font-sans">
      {/* Sidebar */}
      <aside className="w-64 flex-col hidden md:flex bg-white border-r border-[#E5E7EB]">
        <div className="h-16 flex items-center px-6 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2 text-[#1B2B4B] font-bold text-xl">
            <Building className="h-6 w-6 text-[#2563EB]" />
            Tramix
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#1B2B4B] transition-colors">
              <Home className="h-5 w-5" />
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium bg-[#EFF6FF] text-[#2563EB] transition-colors">
              <PlusCircle className="h-5 w-5" />
              Nuevo Permiso
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#1B2B4B] transition-colors">
              <Folder className="h-5 w-5" />
              Mis Trámites
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#1B2B4B] transition-colors">
              <CheckSquare className="h-5 w-5" />
              Checklist IA
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#1B2B4B] transition-colors mt-8">
              <Settings className="h-5 w-5" />
              Configuración
            </a>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-[#E5E7EB] sticky top-0 z-10">
          <div className="flex items-center gap-4 md:hidden">
            <div className="flex items-center gap-2 text-[#1B2B4B] font-bold text-lg">
              <Building className="h-5 w-5 text-[#2563EB]" />
              Tramix
            </div>
          </div>
          <div className="hidden md:flex items-center text-sm text-slate-500">
            Nuevo Permiso
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-slate-500 hover:text-[#1B2B4B] transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-[#EF4444]"></span>
            </button>
            <Avatar className="h-8 w-8 ring-2 ring-white cursor-pointer">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Scrollable page content */}
        <div className="flex-1 overflow-auto p-6 md:p-8 max-w-5xl mx-auto w-full">
          
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#1B2B4B]">Iniciar nueva solicitud</h1>
            <p className="text-slate-500 mt-1">Completá los datos para generar el expediente municipal</p>
          </div>

          {/* Stepper */}
          <div className="mb-8 relative">
            <div className="absolute top-4 left-0 w-full h-0.5 bg-[#E5E7EB] -z-10"></div>
            {/* Active Line progress */}
            <div className="absolute top-4 left-0 w-[15%] h-0.5 bg-[#2563EB] -z-10 transition-all duration-300"></div>
            
            <ul className="flex justify-between items-start">
              {steps.map((step, idx) => (
                <li key={step.id} className="flex flex-col items-center relative z-0 w-1/4">
                  <div 
                    className={`flex items-center justify-center h-8 w-8 rounded-full border-2 text-sm font-semibold mb-2 bg-white
                      ${step.id === activeStep ? 'border-[#2563EB] text-[#2563EB]' : 
                        step.id < activeStep ? 'border-[#2563EB] bg-[#2563EB] text-white' : 
                        'border-[#E5E7EB] text-slate-400'}`}
                  >
                    {step.id < activeStep ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                  </div>
                  <span className={`text-xs md:text-sm font-medium text-center ${step.id === activeStep ? 'text-[#1B2B4B]' : 'text-slate-400'}`}>
                    {step.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form Content */}
          <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="bg-white border-b border-[#E5E7EB] pb-5">
              <CardTitle className="text-lg font-bold text-[#1B2B4B]">Datos del proyecto</CardTitle>
              <CardDescription>Información general sobre la obra a construir</CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8 space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                
                {/* Field */}
                <div className="space-y-2 relative">
                  <Label htmlFor="nombre" className="text-sm font-medium text-slate-700">Nombre del proyecto</Label>
                  <div className="relative">
                    <Input id="nombre" defaultValue="Edificio San Martín" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                  </div>
                </div>

                {/* Field */}
                <div className="space-y-2">
                  <Label htmlFor="municipio" className="text-sm font-medium text-slate-700">Municipio</Label>
                  <Select defaultValue="asuncion">
                    <SelectTrigger id="municipio" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar municipio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asuncion">Asunción</SelectItem>
                      <SelectItem value="luque">Luque</SelectItem>
                      <SelectItem value="fernando">Fernando de la Mora</SelectItem>
                      <SelectItem value="san_lorenzo">San Lorenzo</SelectItem>
                      <SelectItem value="lambare">Lambaré</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Field */}
                <div className="space-y-2">
                  <Label htmlFor="tipo" className="text-sm font-medium text-slate-700">Tipo de permiso</Label>
                  <Select defaultValue="construccion">
                    <SelectTrigger id="tipo" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="construccion">Permiso de Construcción</SelectItem>
                      <SelectItem value="comercial">Habilitación Comercial</SelectItem>
                      <SelectItem value="ampliacion">Ampliación</SelectItem>
                      <SelectItem value="demolicion">Demolición</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Field */}
                <div className="space-y-2 relative">
                  <Label htmlFor="superficie" className="text-sm font-medium text-slate-700">Superficie total (m²)</Label>
                  <div className="relative">
                    <Input id="superficie" type="number" defaultValue="850" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                  </div>
                </div>

                {/* Field */}
                <div className="space-y-2 relative">
                  <Label htmlFor="direccion" className="text-sm font-medium text-slate-700">Dirección del proyecto</Label>
                  <div className="relative">
                    <Input id="direccion" defaultValue="Av. Mariscal López 1520" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                  </div>
                </div>

                {/* Field */}
                <div className="space-y-2 relative">
                  <Label htmlFor="pisos" className="text-sm font-medium text-slate-700">Pisos / Niveles</Label>
                  <div className="relative">
                    <Input id="pisos" type="number" defaultValue="4" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                  </div>
                </div>
              </div>

              {/* File Upload Dropzone */}
              <div className="space-y-2 mt-2">
                <Label className="text-sm font-medium text-slate-700">Subir anteproyecto (PDF)</Label>
                <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-[#EFF6FF] hover:border-[#2563EB] transition-colors cursor-pointer group">
                  <div className="h-12 w-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="h-6 w-6 text-[#2563EB]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1B2B4B] mb-1">Arrastrá tu archivo o hacé clic para seleccionar</h3>
                  <p className="text-xs text-slate-500">Formato PDF, máximo 50MB</p>
                </div>
              </div>

            </CardContent>
            
            <CardFooter className="bg-slate-50 border-t border-[#E5E7EB] p-6 flex items-center justify-end gap-3">
              <Button variant="ghost" className="text-slate-600 hover:text-[#1B2B4B] hover:bg-slate-200 font-medium">
                Cancelar
              </Button>
              <Button className="bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white font-medium px-6">
                Siguiente →
              </Button>
            </CardFooter>
          </Card>
          
        </div>
      </main>
    </div>
  );
}
