import { useState, useMemo, useEffect, useRef } from "react";
import {
  UploadCloud,
  CheckCircle2,
  Building2,
  Hammer,
  Store,
  ChevronRight,
  BrainCircuit,
  AlertTriangle,
  ArrowLeft,
  FileText,
  ShieldAlert,
  Sparkles,
  Send,
  MapPin,
  Clock,
  DollarSign,
  Navigation,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function LocationPicker({ position, onPositionChange }: { position: [number, number]; onPositionChange: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      onPositionChange([e.latlng.lat, e.latlng.lng]);
    },
  });
  return <Marker position={position} icon={markerIcon} />;
}

type AiBadge = "auto" | "manual" | "critical";

interface DocItem {
  name: string;
  detail: string;
  ai: AiBadge;
}

interface ProjectTypeConfig {
  id: string;
  selectValue: string;
  label: string;
  icon: typeof Building2;
  baseDocs: DocItem[];
  conditionalLabel?: string;
  conditionalDocs?: DocItem[];
  conditionQuestion?: string;
}

const projectTypes: ProjectTypeConfig[] = [
  {
    id: "construccion",
    selectValue: "construccion",
    label: "Construcción nueva",
    icon: Building2,
    conditionQuestion: "¿La superficie supera 300m² o es uso no residencial?",
    baseDocs: [
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Título de propiedad / escritura", detail: "PDF. La IA extrae nombre del propietario, superficie del terreno, número de padrón y verifica consistencia con lo declarado.", ai: "auto" },
      { name: "Planos de arquitectura", detail: "PDF digital firmado por arquitecto matriculado. La IA analiza retiros, alturas, FOS/FOT, zonificación y código de colores.", ai: "auto" },
      { name: "Memoria descriptiva del proyecto", detail: "PDF. La IA puede generarla automáticamente desde los datos del proyecto si el usuario no la tiene.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica que la fecha esté vigente y que el padrón coincida con la escritura.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. La IA verifica fecha de emisión (máximo 30 días de vigencia).", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP. La IA verifica que esté vigente y que el número coincida con el firmante de los planos.", ai: "auto" },
      { name: "Registro municipal del profesional", detail: "El arquitecto debe estar registrado en la Municipalidad de Asunción. La IA verifica el número de registro.", ai: "manual" },
    ],
    conditionalLabel: "Requisitos adicionales (superficie > 300m² o uso no residencial)",
    conditionalDocs: [
      { name: "Planos de PCI (Prevención Contra Incendios)", detail: "Requerido según Ord. 468/14. Firmado por arquitecto o ingeniero.", ai: "critical" },
      { name: "Planos de instalaciones sanitarias (SENASA)", detail: "Aprobación de SENASA requerida para disposición de efluentes.", ai: "critical" },
      { name: "Estudio de impacto de tráfico", detail: "Requerido en franjas mixtas y área central (Ord. 146/00).", ai: "auto" },
      { name: "Certificado de bien cultural / patrimonio", detail: "Si el inmueble está en zona de patrimonio histórico (Ord. 28/96).", ai: "auto" },
    ],
  },
  {
    id: "ampliacion",
    selectValue: "ampliacion",
    label: "Ampliación o refacción",
    icon: Hammer,
    baseDocs: [
      { name: "Planos de lo existente (as-built)", detail: "En negro según código de colores municipal. La IA verifica el color correcto y la escala.", ai: "auto" },
      { name: "Planos de la ampliación", detail: "En rojo lo nuevo, negro lo existente. La IA valida la convención de colores y los retiros.", ai: "auto" },
      { name: "Título de propiedad vigente", detail: "Igual que construcción nueva.", ai: "auto" },
      { name: "Permiso original aprobado (si existe)", detail: "PDF del permiso anterior. La IA lo cruza con los planos as-built para detectar inconsistencias.", ai: "auto" },
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica vigencia.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. La IA verifica fecha de emisión (máximo 30 días de vigencia).", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP. La IA verifica que esté vigente.", ai: "auto" },
    ],
  },
  {
    id: "habilitacion",
    selectValue: "comercial",
    label: "Habilitación comercial",
    icon: Store,
    baseDocs: [
      { name: "Informe de uso de suelo", detail: "Solicitado en Unidad de Ordenamiento Urbano. La IA verifica compatibilidad con la zona.", ai: "auto" },
      { name: "CI del titular (copia autenticada)", detail: "Fotocopia autenticada en Secretaría General. La IA verifica nombre con la declaración jurada.", ai: "manual" },
      { name: "Planos del local (arquitectura + PCI)", detail: "Para emitir patente comercial se requieren planos + sistema PCI (Ord. 10-1).", ai: "auto" },
      { name: "Contrato de alquiler o escritura del local", detail: "Acredita el derecho de uso del inmueble. La IA extrae dirección y cruza con la solicitud.", ai: "auto" },
      { name: "RUC de la empresa", detail: "PDF de SET. La IA verifica que el RUC esté activo y la actividad económica sea compatible.", ai: "auto" },
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica vigencia.", ai: "auto" },
    ],
  },
];

function AiBadgeLabel({ type }: { type: AiBadge }) {
  const styles = {
    auto: "bg-emerald-50 text-emerald-700 border-emerald-200",
    manual: "bg-amber-50 text-amber-700 border-amber-200",
    critical: "bg-red-50 text-red-700 border-red-200",
  };
  const labels = { auto: "Auto", manual: "Manual", critical: "Crítico" };
  return <span className={cn("inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border", styles[type])}>{labels[type]}</span>;
}

export default function NuevoPermiso() {
  const [activeStep, setActiveStep] = useState(1);
  const [tipoPermiso, setTipoPermiso] = useState("construccion");
  const [showConditional, setShowConditional] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<Set<string>>(new Set());
  const [uploadedConditional, setUploadedConditional] = useState<Set<number>>(new Set());
  const [nombre, setNombre] = useState("Edificio San Martín");
  const [municipio, setMunicipio] = useState("asuncion");
  const [superficie, setSuperficie] = useState("850");
  const [direccion, setDireccion] = useState("Av. Mariscal López 1520");
  const [segundaCalle, setSegundaCalle] = useState("esq. Calle Palma");
  const [pisos, setPisos] = useState("4");
  const [mapPosition, setMapPosition] = useState<[number, number]>([-25.2867, -57.6470]);

  const steps = [
    { id: 1, name: "Datos del proyecto" },
    { id: 2, name: "Documentos requeridos" },
    { id: 3, name: "Revisión y envío" },
  ];

  const selectedConfig = projectTypes.find((pt) => pt.selectValue === tipoPermiso) || projectTypes[0];
  const allDocs = selectedConfig.baseDocs;
  const conditionalDocs = selectedConfig.conditionalDocs || [];
  const totalDocs = allDocs.length + (showConditional ? conditionalDocs.length : 0);
  const baseUploaded = allDocs.filter((_, i) => uploadedDocs.has(`base-${i}`)).length;
  const condUploaded = showConditional ? conditionalDocs.filter((_, i) => uploadedConditional.has(i)).length : 0;
  const uploadedCount = baseUploaded + condUploaded;
  const docProgress = totalDocs > 0 ? Math.round((uploadedCount / totalDocs) * 100) : 0;

  const stepProgress = useMemo(() => {
    if (activeStep === 1) return 0;
    if (activeStep === 2) return 33;
    return 66;
  }, [activeStep]);

  const municipioLabel = { asuncion: "Asunción", luque: "Luque", fernando: "Fernando de la Mora", san_lorenzo: "San Lorenzo", lambare: "Lambaré" }[municipio] || municipio;

  const toggleBaseDoc = (index: number) => {
    setUploadedDocs(prev => {
      const next = new Set(prev);
      const key = `base-${index}`;
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  const toggleCondDoc = (index: number) => {
    setUploadedConditional(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index); else next.add(index);
      return next;
    });
  };

  const goNext = () => setActiveStep((s) => Math.min(s + 1, 3));
  const goBack = () => setActiveStep((s) => Math.max(s - 1, 1));

  return (
    <AppLayout title="Nuevo Permiso">
      <div className="flex-1 overflow-auto p-6 md:p-8 max-w-5xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1B2B4B]">Iniciar nueva solicitud</h1>
          <p className="text-slate-500 mt-1">Completá los datos para generar el expediente municipal</p>
        </div>

        <div className="mb-8 relative">
          <div className="absolute top-4 left-0 w-full h-0.5 bg-[#E5E7EB] -z-10" />
          <div className="absolute top-4 left-0 h-0.5 bg-[#2563EB] -z-10 transition-all duration-500" style={{ width: `${stepProgress}%` }} />
          <ul className="flex justify-between items-start">
            {steps.map((step) => (
              <li key={step.id} className="flex flex-col items-center relative z-0 w-1/3">
                <div
                  className={cn(
                    "flex items-center justify-center h-8 w-8 rounded-full border-2 text-sm font-semibold mb-2 bg-white transition-all",
                    step.id === activeStep && "border-[#2563EB] text-[#2563EB]",
                    step.id < activeStep && "border-[#2563EB] bg-[#2563EB] text-white",
                    step.id > activeStep && "border-[#E5E7EB] text-slate-400",
                  )}
                >
                  {step.id < activeStep ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                </div>
                <span className={cn("text-xs md:text-sm font-medium text-center", step.id === activeStep ? "text-[#1B2B4B]" : "text-slate-400")}>
                  {step.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {activeStep === 1 && (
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
                    <Input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    {nombre && <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="municipio" className="text-sm font-medium text-slate-700">Municipio</Label>
                  <Select value={municipio} onValueChange={setMunicipio}>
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
                  <Select value={tipoPermiso} onValueChange={(v) => { setTipoPermiso(v); setUploadedDocs(new Set()); setUploadedConditional(new Set()); setShowConditional(false); }}>
                    <SelectTrigger id="tipo" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="construccion">Permiso de Construcción</SelectItem>
                      <SelectItem value="comercial">Habilitación Comercial</SelectItem>
                      <SelectItem value="ampliacion">Ampliación / Refacción</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="superficie" className="text-sm font-medium text-slate-700">Superficie total (m²)</Label>
                  <div className="relative">
                    <Input id="superficie" type="number" value={superficie} onChange={(e) => setSuperficie(e.target.value)} className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    {superficie && <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />}
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="direccion" className="text-sm font-medium text-slate-700">Dirección del proyecto</Label>
                  <div className="relative">
                    <Input id="direccion" value={direccion} onChange={(e) => setDireccion(e.target.value)} className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    {direccion && <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />}
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="segundaCalle" className="text-sm font-medium text-slate-700">Segunda calle o intersección</Label>
                  <div className="relative">
                    <Input id="segundaCalle" value={segundaCalle} onChange={(e) => setSegundaCalle(e.target.value)} placeholder="Ej: esq. Calle Palma" className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    {segundaCalle && <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />}
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="pisos" className="text-sm font-medium text-slate-700">Pisos / Niveles</Label>
                  <div className="relative">
                    <Input id="pisos" type="number" value={pisos} onChange={(e) => setPisos(e.target.value)} className="pr-10 border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                    {pisos && <CheckCircle2 className="absolute right-3 top-2.5 h-4 w-4 text-[#10B981]" />}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#2563EB]" />
                  Ubicación en el mapa
                </Label>
                <p className="text-xs text-slate-500 -mt-1">Hacé clic en el mapa para marcar la ubicación exacta del proyecto</p>
                <div className="rounded-xl overflow-hidden border border-[#E5E7EB] shadow-sm" style={{ height: 300 }}>
                  <MapContainer
                    center={mapPosition}
                    zoom={15}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={true}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationPicker position={mapPosition} onPositionChange={setMapPosition} />
                  </MapContainer>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2">
                  <Navigation className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Coordenadas: {mapPosition[0].toFixed(6)}, {mapPosition[1].toFixed(6)}</span>
                </div>
              </div>

              <div className="space-y-2">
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
            <CardFooter className="bg-slate-50 border-t border-[#E5E7EB] p-6 flex items-center justify-between">
              <div />
              <Button onClick={goNext} className="bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white font-medium px-6">
                Siguiente <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardFooter>
          </Card>
        )}

        {activeStep === 2 && (
          <div className="space-y-6">
            <div className="bg-[#2563EB]/5 border border-[#2563EB]/20 rounded-xl p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-[#1B2B4B]">
                  La IA armó tu checklist de <span className="text-[#2563EB]">{totalDocs} documentos</span> para <span className="font-semibold">{selectedConfig.label}</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Subí cada documento y la IA lo analizará automáticamente. Municipalidad de {municipioLabel} — SATI 2025</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-500">Progreso del expediente</span>
                  <span className={cn("text-sm font-bold", docProgress === 100 ? "text-emerald-600" : "text-[#2563EB]")}>{docProgress}%</span>
                </div>
                <Progress value={docProgress} className="h-2" />
              </div>
              <span className="text-xs text-slate-500 ml-2 whitespace-nowrap">{uploadedCount} de {totalDocs}</span>
            </div>

            <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100 py-3 px-5">
                <CardTitle className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  Documentos requeridos
                  <span className="text-xs font-normal text-slate-400 ml-1">({allDocs.length} documentos)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-slate-50">
                {allDocs.map((doc, i) => {
                  const isUploaded = uploadedDocs.has(`base-${i}`);
                  return (
                    <div key={i} className={cn("flex items-start gap-4 px-5 py-4 transition-colors", isUploaded && "bg-emerald-50/30")}>
                      <button
                        onClick={() => toggleBaseDoc(i)}
                        className={cn(
                          "mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                          isUploaded ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 hover:border-[#2563EB]",
                        )}
                      >
                        {isUploaded && <CheckCircle2 className="w-3 h-3" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={cn("text-sm font-medium", isUploaded ? "text-emerald-700 line-through decoration-emerald-300" : "text-[#1B2B4B]")}>{doc.name}</span>
                          <AiBadgeLabel type={doc.ai} />
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">{doc.detail}</p>
                      </div>
                      {!isUploaded && (
                        <Button variant="outline" size="sm" className="shrink-0 text-xs h-8 gap-1.5" onClick={() => toggleBaseDoc(i)}>
                          <UploadCloud className="w-3.5 h-3.5" /> Subir
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {selectedConfig.conditionalDocs && selectedConfig.conditionalDocs.length > 0 && (
              <Card className={cn("shadow-sm overflow-hidden transition-all", showConditional ? "border-amber-300 bg-amber-50/20" : "border-[#E5E7EB]")}>
                <CardContent className="p-0">
                  <button
                    onClick={() => setShowConditional(!showConditional)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn("w-5 h-5 rounded border-2 flex items-center justify-center transition-all", showConditional ? "bg-amber-500 border-amber-500 text-white" : "border-slate-300")}>
                        {showConditional && <CheckCircle2 className="w-3 h-3" />}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-[#1B2B4B]">{selectedConfig.conditionQuestion}</span>
                        <p className="text-xs text-slate-500 mt-0.5">Si aplica, se agregan {selectedConfig.conditionalDocs.length} documentos adicionales</p>
                      </div>
                    </div>
                    <ChevronRight className={cn("w-4 h-4 text-slate-400 transition-transform", showConditional && "rotate-90")} />
                  </button>

                  {showConditional && (
                    <div className="border-t border-amber-200 divide-y divide-amber-100">
                      <div className="px-5 py-2 bg-amber-50 border-b border-amber-100">
                        <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">{selectedConfig.conditionalLabel}</span>
                      </div>
                      {conditionalDocs.map((doc, i) => {
                        const isUploaded = uploadedConditional.has(i);
                        return (
                          <div key={i} className={cn("flex items-start gap-4 px-5 py-4 transition-colors", isUploaded && "bg-emerald-50/30")}>
                            <button
                              onClick={() => toggleCondDoc(i)}
                              className={cn(
                                "mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                                isUploaded ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 hover:border-[#2563EB]",
                              )}
                            >
                              {isUploaded && <CheckCircle2 className="w-3 h-3" />}
                            </button>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className={cn("text-sm font-medium", isUploaded ? "text-emerald-700 line-through decoration-emerald-300" : "text-[#1B2B4B]")}>{doc.name}</span>
                                <AiBadgeLabel type={doc.ai} />
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed">{doc.detail}</p>
                            </div>
                            {!isUploaded && (
                              <Button variant="outline" size="sm" className="shrink-0 text-xs h-8 gap-1.5" onClick={() => toggleCondDoc(i)}>
                                <UploadCloud className="w-3.5 h-3.5" /> Subir
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            <Card className="border-[#2563EB]/30 bg-[#2563EB]/5 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <BrainCircuit className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-600 leading-relaxed space-y-1">
                    <p><span className="font-semibold text-[#2563EB]">Auto</span> — la IA lee, extrae datos y valida automáticamente</p>
                    <p><span className="font-semibold text-amber-600">Manual</span> — el usuario confirma o completa un dato (1 click)</p>
                    <p><span className="font-semibold text-red-600">Crítico</span> — sin este documento el expediente se rechaza siempre</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between pt-2">
              <Button variant="ghost" onClick={goBack} className="text-slate-600 hover:text-[#1B2B4B]">
                <ArrowLeft className="w-4 h-4 mr-1" /> Volver
              </Button>
              <Button onClick={goNext} className="bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white font-medium px-6">
                Siguiente <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {activeStep === 3 && (
          <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-white border-b border-[#E5E7EB] pb-5">
                <CardTitle className="text-lg font-bold text-[#1B2B4B]">Revisión del expediente</CardTitle>
                <CardDescription>Verificá los datos antes de enviar a la municipalidad</CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#2563EB]" />
                      Datos del proyecto
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Proyecto</span>
                        <span className="font-medium text-[#1B2B4B]">{nombre}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Tipo</span>
                        <span className="font-medium text-[#1B2B4B]">{selectedConfig.label}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Municipio</span>
                        <span className="font-medium text-[#1B2B4B] flex items-center gap-1"><MapPin className="w-3 h-3" />{municipioLabel}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Dirección</span>
                        <span className="font-medium text-[#1B2B4B]">{direccion}</span>
                      </div>
                      {segundaCalle && (
                        <div className="flex justify-between py-1.5 border-b border-slate-50">
                          <span className="text-slate-500">Intersección</span>
                          <span className="font-medium text-[#1B2B4B]">{segundaCalle}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Coordenadas</span>
                        <span className="font-medium text-[#1B2B4B] flex items-center gap-1"><Navigation className="w-3 h-3" />{mapPosition[0].toFixed(4)}, {mapPosition[1].toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Superficie</span>
                        <span className="font-medium text-[#1B2B4B]">{superficie} m²</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-slate-500">Pisos</span>
                        <span className="font-medium text-[#1B2B4B]">{pisos}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#2563EB]" />
                      Documentos
                    </h3>
                    <div className="flex items-center gap-3 bg-slate-50 rounded-lg px-4 py-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-slate-500">Completitud</span>
                          <span className={cn("text-sm font-bold", docProgress === 100 ? "text-emerald-600" : docProgress >= 50 ? "text-[#2563EB]" : "text-amber-600")}>{docProgress}%</span>
                        </div>
                        <Progress value={docProgress} className="h-2" />
                      </div>
                      <span className="text-xs text-slate-500">{uploadedCount}/{totalDocs}</span>
                    </div>
                    <div className="space-y-1.5 max-h-[240px] overflow-y-auto">
                      {allDocs.map((doc, i) => {
                        const isUploaded = uploadedDocs.has(`base-${i}`);
                        return (
                          <div key={i} className="flex items-center gap-2 text-xs py-1">
                            {isUploaded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                            <span className={cn(isUploaded ? "text-slate-600" : "text-amber-700")}>{doc.name}</span>
                          </div>
                        );
                      })}
                      {showConditional && conditionalDocs.map((doc, i) => {
                        const isUploaded = uploadedConditional.has(i);
                        return (
                          <div key={`c-${i}`} className="flex items-center gap-2 text-xs py-1">
                            {isUploaded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                            <span className={cn(isUploaded ? "text-slate-600" : "text-red-700")}>{doc.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <Clock className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Tiempo estimado</p>
                    <p className="text-sm font-bold text-[#1B2B4B]">~5 días hábiles</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <DollarSign className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Tasa estimada</p>
                    <p className="text-sm font-bold text-[#1B2B4B]">Gs. 850.000</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center col-span-2 md:col-span-1">
                    <BrainCircuit className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Prob. aprobación</p>
                    <p className="text-sm font-bold text-emerald-600">{docProgress >= 80 ? "91%" : docProgress >= 50 ? "72%" : "45%"}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50 border-t border-[#E5E7EB] p-6 flex items-center justify-between">
                <Button variant="ghost" onClick={goBack} className="text-slate-600 hover:text-[#1B2B4B]">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver a documentos
                </Button>
                <Button className="bg-[#2563EB] hover:bg-[#2563EB]/90 text-white font-medium px-6 gap-2">
                  <Send className="w-4 h-4" /> Enviar expediente
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
