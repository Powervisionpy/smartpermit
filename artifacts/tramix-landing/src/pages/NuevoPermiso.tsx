import { useState } from "react";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AppLayout from "@/components/AppLayout";

export default function NuevoPermiso() {
  const [activeStep] = useState(1);

  const steps = [
    { id: 1, name: "Datos del proyecto" },
    { id: 2, name: "Requisitos municipales" },
    { id: 3, name: "Documentos" },
    { id: 4, name: "Revisión y envío" },
  ];

  return (
    <AppLayout title="Nuevo Permiso">
      <div className="flex-1 overflow-auto p-6 md:p-8 max-w-5xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1B2B4B]">Iniciar nueva solicitud</h1>
          <p className="text-slate-500 mt-1">Completá los datos para generar el expediente municipal</p>
        </div>

        <div className="mb-8 relative">
          <div className="absolute top-4 left-0 w-full h-0.5 bg-[#E5E7EB] -z-10" />
          <div className="absolute top-4 left-0 w-[15%] h-0.5 bg-[#2563EB] -z-10 transition-all duration-300" />
          <ul className="flex justify-between items-start">
            {steps.map((step) => (
              <li key={step.id} className="flex flex-col items-center relative z-0 w-1/4">
                <div
                  className={`flex items-center justify-center h-8 w-8 rounded-full border-2 text-sm font-semibold mb-2 bg-white ${
                    step.id === activeStep
                      ? "border-[#2563EB] text-[#2563EB]"
                      : step.id < activeStep
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#E5E7EB] text-slate-400"
                  }`}
                >
                  {step.id < activeStep ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                </div>
                <span className={`text-xs md:text-sm font-medium text-center ${step.id === activeStep ? "text-[#1B2B4B]" : "text-slate-400"}`}>
                  {step.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden bg-white">
          <CardHeader className="bg-white border-b border-[#E5E7EB] pb-5">
            <CardTitle className="text-lg font-bold text-[#1B2B4B]">Datos del proyecto</CardTitle>
            <CardDescription>Información general sobre la obra a construir</CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2 relative">
                <Label htmlFor="nombre" className="text-sm font-medium text-slate-700">Nombre del proyecto</Label>
                <div className="relative">
                  <Input id="nombre" defaultValue="Edificio San Martín" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                  <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                </div>
              </div>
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
              <div className="space-y-2 relative">
                <Label htmlFor="superficie" className="text-sm font-medium text-slate-700">Superficie total (m²)</Label>
                <div className="relative">
                  <Input id="superficie" type="number" defaultValue="850" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                  <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                </div>
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="direccion" className="text-sm font-medium text-slate-700">Dirección del proyecto</Label>
                <div className="relative">
                  <Input id="direccion" defaultValue="Av. Mariscal López 1520" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                  <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                </div>
              </div>
              <div className="space-y-2 relative">
                <Label htmlFor="pisos" className="text-sm font-medium text-slate-700">Pisos / Niveles</Label>
                <div className="relative">
                  <Input id="pisos" type="number" defaultValue="4" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                  <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />
                </div>
              </div>
            </div>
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
    </AppLayout>
  );
}
