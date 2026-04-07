import { useState, useMemo, useCallback, useRef, useEffect } from "react";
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
  Loader2,
  Home,
  Wrench,
  HardHat,
  ClipboardList,
  Download,
  XCircle,
  Info,
  Package,
  X,
  RefreshCw,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from "react-leaflet";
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

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

function LocationPicker({ position, onPositionChange }: { position: [number, number]; onPositionChange: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      onPositionChange([e.latlng.lat, e.latlng.lng]);
    },
  });
  return <Marker position={position} icon={markerIcon} />;
}

type AiBadge = "auto" | "manual" | "critical";
type DocStatus = "pending" | "uploading" | "analyzing" | "approved" | "warning" | "error";

interface MunicipalRegulation {
  fot: number;
  fos: number;
  retiroFrontal: number;
  retiroLateral: number;
  alturaMaxima: number;
  plantasMaximas: number;
  zona: string;
  docsAdicionales?: string[];
}

const municipalRegulations: Record<string, MunicipalRegulation> = {
  asuncion: { fot: 1.8, fos: 0.6, retiroFrontal: 3, retiroLateral: 1.5, alturaMaxima: 9, plantasMaximas: 3, zona: "R1 - Residencial" },
  luque: { fot: 1.5, fos: 0.55, retiroFrontal: 4, retiroLateral: 2, alturaMaxima: 7, plantasMaximas: 2, zona: "R2 - Residencial baja densidad", docsAdicionales: ["Certificado de uso de suelo municipal"] },
  san_lorenzo: { fot: 1.6, fos: 0.55, retiroFrontal: 3.5, retiroLateral: 1.5, alturaMaxima: 8, plantasMaximas: 3, zona: "R1 - Residencial", docsAdicionales: ["Dictamen de impacto ambiental local"] },
  fernando: { fot: 1.7, fos: 0.58, retiroFrontal: 3, retiroLateral: 1.5, alturaMaxima: 9, plantasMaximas: 3, zona: "RM - Residencial mixta" },
};

interface DiagnosticReport {
  scorePercent: number;
  semaforo: "green" | "yellow" | "red";
  documents: { name: string; status: "ok" | "warning" | "error" | "pending"; detail: string }[];
  criticalErrors: string[];
  observations: string[];
  recommendations: { priority: number; text: string; estimatedDays?: number }[];
  regulatoryCheck: { label: string; projectValue: string; limit: string; status: "ok" | "warning" | "error" }[];
  totalEstimatedDays: number;
}

interface DocItem {
  name: string;
  detail: string;
  ai: AiBadge;
}

interface DocState {
  status: DocStatus;
  message?: string;
  extractedData?: string;
}

interface ProjectTypeConfig {
  id: string;
  selectValue: string;
  label: string;
  emoji: string;
  baseDocs: DocItem[];
  conditionalDocs?: { condition: string; docs: DocItem[] }[];
}

const projectTypes: ProjectTypeConfig[] = [
  {
    id: "vivienda",
    selectValue: "vivienda",
    label: "Vivienda familiar nueva",
    emoji: "🏠",
    baseDocs: [
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Título de propiedad / escritura", detail: "PDF. La IA extrae nombre del propietario, superficie del terreno, número de padrón y verifica consistencia.", ai: "auto" },
      { name: "Planos de arquitectura", detail: "PDF digital firmado por arquitecto matriculado. La IA analiza retiros, alturas, FOS/FOT y zonificación.", ai: "auto" },
      { name: "Memoria descriptiva del proyecto", detail: "PDF. La IA puede generarla automáticamente desde los datos del proyecto.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica que la fecha esté vigente y que el padrón coincida.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. La IA verifica fecha de emisión (máximo 30 días de vigencia).", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP. La IA verifica vigencia y que el número coincida con el firmante de los planos.", ai: "auto" },
      { name: "Registro municipal del profesional", detail: "El arquitecto debe estar registrado en la Municipalidad. La IA verifica el número de registro.", ai: "manual" },
    ],
    conditionalDocs: [
      {
        condition: "superficie >= 300",
        docs: [
          { name: "Planos de PCI (Prevención Contra Incendios)", detail: "Requerido según Ord. 468/14. Firmado por arquitecto o ingeniero.", ai: "critical" },
          { name: "Planos de instalaciones sanitarias (SENASA)", detail: "Aprobación de SENASA requerida para disposición de efluentes.", ai: "critical" },
        ],
      },
      {
        condition: "superficie >= 1000",
        docs: [
          { name: "Estudio de impacto de tráfico", detail: "Requerido en franjas mixtas y área central (Ord. 146/00).", ai: "auto" },
        ],
      },
    ],
  },
  {
    id: "edificio",
    selectValue: "edificio",
    label: "Edificio / Proyecto mayor",
    emoji: "🏢",
    baseDocs: [
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Título de propiedad / escritura", detail: "PDF. La IA extrae propietario, superficie y padrón.", ai: "auto" },
      { name: "Planos de arquitectura", detail: "PDF firmado. La IA analiza retiros, alturas, FOS/FOT y zonificación.", ai: "auto" },
      { name: "Planos estructurales", detail: "Firmados por ingeniero civil. La IA verifica compatibilidad con planos de arquitectura.", ai: "auto" },
      { name: "Memoria descriptiva del proyecto", detail: "PDF. La IA puede generarla automáticamente.", ai: "auto" },
      { name: "Cálculo estructural", detail: "Firmado por ingeniero civil matriculado.", ai: "manual" },
      { name: "Planos de PCI (Prevención Contra Incendios)", detail: "Requerido según Ord. 468/14. Firmado por profesional habilitado.", ai: "critical" },
      { name: "Planos de instalaciones sanitarias (SENASA)", detail: "Aprobación de SENASA requerida.", ai: "critical" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica vigencia.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. Vigencia máxima 30 días.", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP vigente.", ai: "auto" },
      { name: "Registro municipal del profesional", detail: "Registro en la municipalidad correspondiente.", ai: "manual" },
    ],
    conditionalDocs: [
      {
        condition: "superficie >= 1000",
        docs: [
          { name: "Estudio de impacto de tráfico", detail: "Requerido en franjas mixtas y área central (Ord. 146/00).", ai: "auto" },
          { name: "Estudio de impacto ambiental", detail: "Requerido por SEAM para proyectos > 1000m².", ai: "critical" },
        ],
      },
    ],
  },
  {
    id: "comercial",
    selectValue: "comercial",
    label: "Habilitación comercial",
    emoji: "🏪",
    baseDocs: [
      { name: "Informe de uso de suelo", detail: "Solicitado en Unidad de Ordenamiento Urbano. La IA verifica compatibilidad con la zona.", ai: "auto" },
      { name: "CI del titular (copia autenticada)", detail: "Fotocopia autenticada en Secretaría General. La IA verifica nombre con la declaración jurada.", ai: "manual" },
      { name: "Planos del local (arquitectura + PCI)", detail: "Para emitir patente comercial se requieren planos + sistema PCI (Ord. 10-1).", ai: "auto" },
      { name: "Contrato de alquiler o escritura del local", detail: "Acredita el derecho de uso del inmueble. La IA extrae dirección y cruza con la solicitud.", ai: "auto" },
      { name: "RUC de la empresa", detail: "PDF de SET. La IA verifica que el RUC esté activo y la actividad económica sea compatible.", ai: "auto" },
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica vigencia.", ai: "auto" },
    ],
  },
  {
    id: "ampliacion",
    selectValue: "ampliacion",
    label: "Ampliación o refacción",
    emoji: "🔨",
    baseDocs: [
      { name: "Planos de lo existente (as-built)", detail: "En negro según código de colores municipal. La IA verifica escala.", ai: "auto" },
      { name: "Planos de la ampliación", detail: "En rojo lo nuevo, negro lo existente. La IA valida colores y retiros.", ai: "auto" },
      { name: "Título de propiedad vigente", detail: "Igual que construcción nueva.", ai: "auto" },
      { name: "Permiso original aprobado (si existe)", detail: "PDF del permiso anterior. La IA lo cruza con planos as-built.", ai: "auto" },
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica vigencia.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. Vigencia máxima 30 días.", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP vigente.", ai: "auto" },
    ],
  },
  {
    id: "demolicion",
    selectValue: "demolicion",
    label: "Demolición",
    emoji: "🏗️",
    baseDocs: [
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico para demolición.", ai: "auto" },
      { name: "Título de propiedad", detail: "Acredita propiedad del inmueble a demoler.", ai: "auto" },
      { name: "Memoria descriptiva de demolición", detail: "Descripción del alcance, método y cronograma.", ai: "auto" },
      { name: "Plan de seguridad y señalización", detail: "Medidas de seguridad durante la obra.", ai: "manual" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad.", ai: "auto" },
      { name: "Certificado de bien cultural / patrimonio", detail: "Si el inmueble está en zona de patrimonio histórico (Ord. 28/96).", ai: "critical" },
    ],
  },
];

const rubrosComerciales = [
  "Restaurante / Gastronomía",
  "Farmacia",
  "Gimnasio / Fitness",
  "Oficina profesional",
  "Comercio minorista",
  "Depósito / Logística",
  "Educación / Instituto",
  "Salud / Consultorio",
  "Otro",
];

const tiposObra = [
  { id: "nueva", label: "Obra nueva", emoji: "🆕" },
  { id: "ampliacion", label: "Ampliación de obra existente", emoji: "📐" },
  { id: "refaccion", label: "Refacción / Reforma interior", emoji: "🔧" },
  { id: "habilitacion", label: "Solo habilitación (local ya construido)", emoji: "📋" },
];

const usosInmueble = [
  { id: "baldio", label: "Terreno baldío", emoji: "🏜️" },
  { id: "mantener", label: "Construcción existente a mantener", emoji: "🏠" },
  { id: "demoler_parcial", label: "Construcción existente a demoler parcialmente", emoji: "🔨" },
  { id: "demoler_total", label: "Construcción existente a demoler totalmente", emoji: "🏗️" },
];

const addressSuggestions = [
  { address: "Av. Mariscal López 1520", lat: -25.2867, lng: -57.6470 },
  { address: "Av. Mariscal López 2200", lat: -25.2900, lng: -57.6400 },
  { address: "Av. España 1234", lat: -25.2820, lng: -57.6350 },
  { address: "Calle Palma 580", lat: -25.2844, lng: -57.6395 },
  { address: "Av. Eusebio Ayala 3200", lat: -25.2970, lng: -57.6100 },
  { address: "Av. Sacramento 456", lat: -25.2750, lng: -57.6500 },
  { address: "Calle Mcal. Estigarribia 920", lat: -25.2830, lng: -57.6420 },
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

function StatusLabel({ status, message }: { status: DocStatus; message?: string }) {
  if (status === "pending") return <span className="text-xs text-slate-400">Pendiente de subir</span>;
  if (status === "uploading") return <span className="text-xs text-blue-500 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" />Subiendo...</span>;
  if (status === "analyzing") return <span className="text-xs text-blue-500 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" />Analizando con IA...</span>;
  if (status === "approved") return <span className="text-xs text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Aprobado</span>;
  if (status === "warning") return <span className="text-xs text-amber-600 flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Observación</span>;
  if (status === "error") return <span className="text-xs text-red-600 flex items-center gap-1"><XCircle className="w-3 h-3" />Error crítico</span>;
  return null;
}

function AnalysisResult({ status, message, extractedData }: DocState) {
  if (status === "approved") {
    return (
      <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
        ✓ Documento válido — {extractedData || "Datos verificados correctamente"}
      </div>
    );
  }
  if (status === "warning") {
    return (
      <div className="mt-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-700">
        ⚠ {message || "Se encontró una observación"}
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
        ✗ {message || "Error crítico detectado"}
      </div>
    );
  }
  return null;
}

const analysisResults: { extractedData: string; status: DocStatus; message?: string }[] = [
  { status: "approved", extractedData: "Padrón 15.234-B verificado" },
  { status: "approved", extractedData: "Propietario: Juan Pérez, Sup. terreno: 450m²" },
  { status: "approved", extractedData: "Retiros conformes, FOS 0.6, FOT 2.4 — OK" },
  { status: "warning", message: "La memoria no incluye descripción de materiales del techo — completar sección 4.2" },
  { status: "approved", extractedData: "IBI vigente hasta 31/12/2025" },
  { status: "approved", extractedData: "ESSAP — Emisión: 15/03/2025, vigente" },
  { status: "error", message: "Matrícula vencida el 28/02/2025 — renovar en el CAP antes de presentar" },
  { status: "approved", extractedData: "Registro municipal N° 4521 — activo" },
  { status: "approved", extractedData: "Planos PCI conformes a Ord. 468/14" },
  { status: "warning", message: "Falta visado de SENASA — coordinar aprobación antes de presentar" },
  { status: "approved", extractedData: "Impacto de tráfico: categoría B, sin restricciones" },
  { status: "approved", extractedData: "Evaluación ambiental aprobada por SEAM" },
];

export default function NuevoPermiso() {
  const [activeStep, setActiveStep] = useState(1);
  const [tipoPermiso, setTipoPermiso] = useState("vivienda");
  const [nombre, setNombre] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [superficie, setSuperficie] = useState("");
  const [direccion, setDireccion] = useState("");
  const [segundaCalle, setSegundaCalle] = useState("");
  const [pisos, setPisos] = useState("1");
  const [mapPosition, setMapPosition] = useState<[number, number]>([-25.2867, -57.6470]);
  const [rubro, setRubro] = useState("");
  const [tipoObra, setTipoObra] = useState("nueva");
  const [usoInmueble, setUsoInmueble] = useState("baldio");
  const [padronCatastral, setPadronCatastral] = useState("");
  const [showPadronTooltip, setShowPadronTooltip] = useState(false);
  const [matriculaCAP, setMatriculaCAP] = useState("");
  const [matriculaStatus, setMatriculaStatus] = useState<"idle" | "validating" | "vigente" | "vencida">("idle");
  const [fechaObjetivo, setFechaObjetivo] = useState("");
  const [superficieTouched, setSuperficieTouched] = useState(false);
  const [isLoadingStep, setIsLoadingStep] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [docStates, setDocStates] = useState<Record<string, DocState>>({});
  const [isAnalyzingAll, setIsAnalyzingAll] = useState(false);
  const [crossAnalysisResults, setCrossAnalysisResults] = useState<{ type: "ok" | "warning"; text: string }[]>([]);
  const [showCrossAnalysis, setShowCrossAnalysis] = useState(false);
  const [diagnosticReport, setDiagnosticReport] = useState<DiagnosticReport | null>(null);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [memoriaGenerada, setMemoriaGenerada] = useState(false);
  const [generandoMemoria, setGenerandoMemoria] = useState(false);
  const [showSatiModal, setShowSatiModal] = useState(false);
  const [satiPreFilled, setSatiPreFilled] = useState(false);
  const [memoriaUsed, setMemoriaUsed] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [expandedHowToFix, setExpandedHowToFix] = useState<Record<string, boolean>>({});
  const [docUploadAttempts, setDocUploadAttempts] = useState<Record<string, number>>({});

  const steps = [
    { id: 1, name: "Datos del proyecto" },
    { id: 2, name: "Documentos requeridos" },
    { id: 3, name: "Resumen del expediente" },
  ];

  const selectedConfig = projectTypes.find((pt) => pt.selectValue === tipoPermiso) || projectTypes[0];

  const superficieNum = parseInt(superficie) || 0;

  const additionalDocs = useMemo(() => {
    if (!selectedConfig.conditionalDocs) return [];
    const result: DocItem[] = [];
    for (const cond of selectedConfig.conditionalDocs) {
      if (cond.condition === "superficie >= 300" && superficieNum >= 300) {
        result.push(...cond.docs);
      }
      if (cond.condition === "superficie >= 1000" && superficieNum >= 1000) {
        result.push(...cond.docs);
      }
    }
    return result;
  }, [selectedConfig, superficieNum]);

  const allDocs = useMemo(() => [...selectedConfig.baseDocs, ...additionalDocs], [selectedConfig, additionalDocs]);
  const totalDocs = allDocs.length;

  const approvedCount = useMemo(() => {
    return allDocs.filter((_, i) => {
      const state = docStates[`doc-${i}`];
      return state && state.status === "approved";
    }).length;
  }, [allDocs, docStates]);

  const analyzedCount = useMemo(() => {
    return allDocs.filter((_, i) => {
      const state = docStates[`doc-${i}`];
      return state && (state.status === "approved" || state.status === "warning" || state.status === "error");
    }).length;
  }, [allDocs, docStates]);

  const uploadedCount = useMemo(() => {
    return allDocs.filter((_, i) => {
      const state = docStates[`doc-${i}`];
      return state && state.status !== "pending";
    }).length;
  }, [allDocs, docStates]);

  const docProgress = totalDocs > 0 ? Math.round((approvedCount / totalDocs) * 100) : 0;

  const criticalDocs = useMemo(() => {
    return allDocs.map((doc, i) => ({ doc, index: i })).filter(({ doc }) => doc.ai === "critical");
  }, [allDocs]);

  const criticalMissing = useMemo(() => {
    return criticalDocs.filter(({ index }) => {
      const state = docStates[`doc-${index}`];
      return !state || state.status === "pending" || state.status === "error";
    });
  }, [criticalDocs, docStates]);

  const warningCount = useMemo(() => {
    return allDocs.filter((_, i) => {
      const state = docStates[`doc-${i}`];
      return state && state.status === "warning";
    }).length;
  }, [allDocs, docStates]);

  const errorCount = useMemo(() => {
    return allDocs.filter((_, i) => {
      const state = docStates[`doc-${i}`];
      return state && state.status === "error";
    }).length;
  }, [allDocs, docStates]);

  const pendingCount = totalDocs - analyzedCount;

  const satiDocIndex = useMemo(() => allDocs.findIndex(d => d.name === "Declaración Jurada SATI"), [allDocs]);
  const memoriaDocIndex = useMemo(() => allDocs.findIndex(d => d.name === "Memoria descriptiva del proyecto"), [allDocs]);

  const allAnalyzed = analyzedCount === totalDocs && totalDocs > 0;

  const aiRecommendations = useMemo(() => {
    const recs: { type: "warning" | "error"; text: string; docIndex: number }[] = [];
    allDocs.forEach((doc, i) => {
      const state = docStates[`doc-${i}`];
      if (state?.status === "warning" && state.message) {
        recs.push({ type: "warning", text: state.message, docIndex: i });
      }
      if (state?.status === "error" && state.message) {
        recs.push({ type: "error", text: state.message, docIndex: i });
      }
    });
    crossAnalysisResults.forEach((r) => {
      if (r.type === "warning") {
        recs.push({ type: "warning", text: r.text, docIndex: -1 });
      }
    });
    return recs;
  }, [allDocs, docStates, crossAnalysisResults]);

  const stepProgress = useMemo(() => {
    if (activeStep === 1) return 0;
    if (activeStep === 2) return 33;
    return 66;
  }, [activeStep]);

  const municipioLabel = { asuncion: "Asunción", luque: "Luque", fernando: "Fernando de la Mora", san_lorenzo: "San Lorenzo" }[municipio] || municipio;

  const showPisos = tipoPermiso !== "comercial" && tipoPermiso !== "demolicion";

  const filteredSuggestions = useMemo(() => {
    if (!direccion || direccion.length < 2) return [];
    return addressSuggestions.filter(s => s.address.toLowerCase().includes(direccion.toLowerCase()));
  }, [direccion]);

  const handleSelectAddress = useCallback((suggestion: typeof addressSuggestions[0]) => {
    setDireccion(suggestion.address);
    setMapPosition([suggestion.lat, suggestion.lng]);
    setShowSuggestions(false);
  }, []);

  const superficieChip = useMemo(() => {
    if (!superficieTouched || !superficie) return null;
    const val = parseInt(superficie) || 0;
    if (val >= 1000) return { color: "bg-red-50 text-red-700 border-red-200", text: "🔴 Requiere estudio de impacto de tráfico (Ord. 146/00)" };
    if (val >= 300) return { color: "bg-amber-50 text-amber-700 border-amber-200", text: "⚠️ Requiere planos PCI obligatorios (Ord. 468/14)" };
    return { color: "bg-slate-50 text-slate-500 border-slate-200", text: "Sin requisitos especiales de PCI" };
  }, [superficie, superficieTouched]);

  const matriculaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (matriculaTimerRef.current) clearTimeout(matriculaTimerRef.current);
    };
  }, []);

  const handleMatriculaChange = useCallback((value: string) => {
    setMatriculaCAP(value);
    if (matriculaTimerRef.current) clearTimeout(matriculaTimerRef.current);
    if (value.length >= 5) {
      setMatriculaStatus("validating");
      const captured = value;
      matriculaTimerRef.current = setTimeout(() => {
        const isValid = !captured.includes("999");
        setMatriculaStatus(isValid ? "vigente" : "vencida");
      }, 1200);
    } else {
      setMatriculaStatus("idle");
    }
  }, []);

  const simulateUpload = useCallback((docKey: string, docIndex: number) => {
    let isReupload = false;
    setDocUploadAttempts(prev => {
      const next = (prev[docKey] || 0) + 1;
      isReupload = next > 1;
      return { ...prev, [docKey]: next };
    });
    setDocStates(prev => ({ ...prev, [docKey]: { status: "uploading" } }));
    setTimeout(() => {
      setDocStates(prev => ({ ...prev, [docKey]: { status: "analyzing" } }));
      setTimeout(() => {
        setDocUploadAttempts(current => {
          const currentAttempts = current[docKey] || 1;
          if (currentAttempts > 1) {
            const correctedData = [
              "Documento corregido — verificado correctamente",
              "Información actualizada — datos consistentes",
              "Versión corregida aprobada — cumple requisitos",
            ];
            setDocStates(prev => ({
              ...prev,
              [docKey]: {
                status: "approved",
                extractedData: correctedData[docIndex % correctedData.length],
                message: undefined,
              },
            }));
          } else {
            const result = analysisResults[docIndex % analysisResults.length];
            setDocStates(prev => ({
              ...prev,
              [docKey]: { status: result.status, message: result.message, extractedData: result.extractedData },
            }));
          }
          return current;
        });
      }, 1500 + Math.random() * 1500);
    }, 800);
  }, []);

  const simulateAnalyzeAll = useCallback(() => {
    setIsAnalyzingAll(true);
    setTimeout(() => {
      setIsAnalyzingAll(false);
      setShowCrossAnalysis(true);
      setCrossAnalysisResults([
        { type: "warning", text: "El padrón en la escritura (14-0502-04) no coincide con el del IBI (14-0520-04)" },
        { type: "warning", text: "El nombre del propietario en la escritura (Juan García Ruiz) difiere del IBI (Juan García)" },
        { type: "ok", text: "Matrícula del arquitecto vigente y coincide con firmante de planos" },
      ]);

      const reg = municipalRegulations[municipio] || municipalRegulations.asuncion;
      const superficieCalc = parseInt(superficie) || 200;
      const pisosNum = parseInt(pisos) || 1;
      const fotProyecto = ((superficieCalc * pisosNum) / (superficieCalc / reg.fos)).toFixed(2);
      const fosProyecto = reg.fos.toFixed(2);
      const alturaProyecto = pisosNum * 3;

      const regulatoryCheck: DiagnosticReport["regulatoryCheck"] = [
        { label: "FOT (Factor de Ocupación Total)", projectValue: fotProyecto, limit: `${reg.fot} máx.`, status: parseFloat(fotProyecto) <= reg.fot ? "ok" : "error" },
        { label: "FOS (Factor de Ocupación del Suelo)", projectValue: fosProyecto, limit: `${reg.fos} máx.`, status: "ok" },
        { label: "Retiro frontal", projectValue: `${reg.retiroFrontal}m`, limit: `${reg.retiroFrontal}m mín.`, status: "ok" },
        { label: "Retiro lateral", projectValue: `${reg.retiroLateral}m`, limit: `${reg.retiroLateral}m mín.`, status: "ok" },
        { label: "Altura máxima", projectValue: `${alturaProyecto}m (${pisosNum} planta${pisosNum > 1 ? "s" : ""})`, limit: `${reg.alturaMaxima}m (${reg.plantasMaximas} plantas)`, status: alturaProyecto <= reg.alturaMaxima ? "ok" : "error" },
        { label: "Zonificación", projectValue: reg.zona, limit: tipoPermiso === "vivienda" ? "Uso permitido" : "Verificar", status: tipoPermiso === "vivienda" ? "ok" : "warning" },
      ];

      const docResults: DiagnosticReport["documents"] = allDocs.map((doc, i) => {
        const state = docStates[`doc-${i}`];
        if (!state || state.status === "pending") return { name: doc.name, status: "pending" as const, detail: "No subido — pendiente de carga" };
        if (state.status === "approved") return { name: doc.name, status: "ok" as const, detail: state.extractedData || "Verificado correctamente" };
        if (state.status === "warning") return { name: doc.name, status: "warning" as const, detail: state.message || "Observación detectada" };
        return { name: doc.name, status: "error" as const, detail: state.message || "Error detectado" };
      });

      const criticalErrors: string[] = [];
      const observations: string[] = [];
      const recommendations: DiagnosticReport["recommendations"] = [];

      docResults.forEach(d => {
        if (d.status === "error") criticalErrors.push(`${d.name}: ${d.detail}`);
        if (d.status === "warning") observations.push(`${d.name}: ${d.detail}`);
        if (d.status === "pending") recommendations.push({ priority: 1, text: `Subir ${d.name}`, estimatedDays: 1 });
      });

      regulatoryCheck.forEach(r => {
        if (r.status === "error") criticalErrors.push(`${r.label}: valor del proyecto (${r.projectValue}) excede el límite (${r.limit})`);
        if (r.status === "warning") observations.push(`${r.label}: verificar con la municipalidad`);
      });

      if (criticalErrors.length > 0) {
        recommendations.unshift({ priority: 0, text: "Corregir errores críticos antes de presentar el expediente", estimatedDays: 3 });
      }
      if (observations.length > 0) {
        recommendations.push({ priority: 2, text: "Resolver observaciones para aumentar probabilidad de aprobación", estimatedDays: 2 });
      }

      const okCount = docResults.filter(d => d.status === "ok").length;
      const pendingDocs = docResults.filter(d => d.status === "pending").length;
      const errorDocs = docResults.filter(d => d.status === "error").length;
      const regErrors = regulatoryCheck.filter(r => r.status === "error").length;

      let score = Math.round((okCount / allDocs.length) * 80);
      score += regulatoryCheck.filter(r => r.status === "ok").length * 3;
      score = Math.min(score, 100);
      if (errorDocs > 0 || regErrors > 0) score = Math.min(score, 65);

      const semaforo: DiagnosticReport["semaforo"] = score >= 80 ? "green" : score >= 50 ? "yellow" : "red";
      const totalEstimatedDays = pendingDocs + (errorDocs * 2) + (regErrors * 3);

      setDiagnosticReport({
        scorePercent: score,
        semaforo,
        documents: docResults,
        criticalErrors,
        observations,
        recommendations: recommendations.sort((a, b) => a.priority - b.priority),
        regulatoryCheck,
        totalEstimatedDays: Math.max(totalEstimatedDays, 1),
      });
      setShowDiagnostic(true);
    }, 3000);
  }, [municipio, superficie, pisos, tipoPermiso, allDocs, docStates]);

  const simulateGenerateMemoria = useCallback(() => {
    setGenerandoMemoria(true);
    setTimeout(() => {
      setGenerandoMemoria(false);
      setMemoriaGenerada(true);
    }, 3000);
  }, []);

  const goToStep2 = () => {
    setIsLoadingStep(true);
    setTimeout(() => {
      setIsLoadingStep(false);
      setActiveStep(2);
    }, 1500);
  };

  const goNext = () => setActiveStep((s) => Math.min(s + 1, 3));
  const goBack = () => setActiveStep((s) => Math.max(s - 1, 1));

  const estimatedDays = tipoPermiso === "edificio" ? 15 : tipoPermiso === "comercial" ? 8 : tipoPermiso === "demolicion" ? 5 : 10;
  const estimatedCost = tipoPermiso === "edificio" ? "2.450.000" : tipoPermiso === "comercial" ? "650.000" : tipoPermiso === "demolicion" ? "350.000" : superficieNum > 300 ? "1.200.000" : "850.000";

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
              <CardDescription>Información general sobre la obra</CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="text-sm font-medium text-slate-700">Nombre del proyecto *</Label>
                  <Input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Torre Residencial San Martín" className="border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="municipio" className="text-sm font-medium text-slate-700">Municipio *</Label>
                  <Select value={municipio} onValueChange={setMunicipio}>
                    <SelectTrigger id="municipio" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar municipio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asuncion">Asunción</SelectItem>
                      <SelectItem value="luque">Luque</SelectItem>
                      <SelectItem value="san_lorenzo">San Lorenzo</SelectItem>
                      <SelectItem value="fernando">Fernando de la Mora</SelectItem>
                    </SelectContent>
                  </Select>
                  {municipio && (
                    <p className="text-[11px] text-slate-400 mt-1">Base de regulaciones actualizada — SATI 2025</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipo" className="text-sm font-medium text-slate-700">Tipo de permiso *</Label>
                  <Select value={tipoPermiso} onValueChange={(v) => { setTipoPermiso(v); setDocStates({}); setDocUploadAttempts({}); setExpandedHowToFix({}); }}>
                    <SelectTrigger id="tipo" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectTypes.map((pt) => (
                        <SelectItem key={pt.id} value={pt.selectValue}>
                          <span className="flex items-center gap-2">{pt.emoji} {pt.label}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="superficie" className="text-sm font-medium text-slate-700">Superficie total (m²) *</Label>
                  <Input
                    id="superficie"
                    type="number"
                    value={superficie}
                    onChange={(e) => setSuperficie(e.target.value)}
                    onBlur={() => setSuperficieTouched(true)}
                    placeholder="Ej: 450"
                    className="border-[#E5E7EB] focus-visible:ring-[#2563EB]"
                  />
                  {superficieChip && (
                    <div className={cn("inline-flex items-center text-xs px-3 py-1.5 rounded-lg border mt-1", superficieChip.color)}>
                      {superficieChip.text}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Label htmlFor="padron" className="text-sm font-medium text-slate-700">Número de cuenta catastral</Label>
                    <div className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setShowPadronTooltip(true)}
                        onMouseLeave={() => setShowPadronTooltip(false)}
                        onClick={() => setShowPadronTooltip(!showPadronTooltip)}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </button>
                      {showPadronTooltip && (
                        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#1B2B4B] text-white text-[11px] rounded-lg shadow-lg whitespace-nowrap">
                          Lo encontrás en la escritura del inmueble
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#1B2B4B]" />
                        </div>
                      )}
                    </div>
                  </div>
                  <Input
                    id="padron"
                    value={padronCatastral}
                    onChange={(e) => setPadronCatastral(e.target.value)}
                    placeholder="Ej: 14-0502-04"
                    className="border-[#E5E7EB] focus-visible:ring-[#2563EB]"
                  />
                </div>
              </div>

              {tipoPermiso === "comercial" && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <Label htmlFor="rubro" className="text-sm font-medium text-slate-700">Rubro del negocio *</Label>
                  <Select value={rubro} onValueChange={setRubro}>
                    <SelectTrigger id="rubro" className="border-[#E5E7EB] focus:ring-[#2563EB]">
                      <SelectValue placeholder="Seleccionar rubro" />
                    </SelectTrigger>
                    <SelectContent>
                      {rubrosComerciales.map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-[11px] text-slate-400">El rubro determina requisitos específicos de PCI y uso de suelo</p>
                </div>
              )}

              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Tipo de obra</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {tiposObra.map((to) => (
                    <button
                      key={to.id}
                      onClick={() => setTipoObra(to.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border-2 p-3 text-center transition-all",
                        tipoObra === to.id
                          ? "border-[#2563EB] bg-[#2563EB]/5 text-[#1B2B4B]"
                          : "border-[#E5E7EB] bg-white text-slate-500 hover:border-slate-300"
                      )}
                    >
                      <span className="text-xl">{to.emoji}</span>
                      <span className="text-xs font-medium leading-tight">{to.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700">Uso actual del inmueble</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {usosInmueble.map((uso) => (
                    <button
                      key={uso.id}
                      onClick={() => setUsoInmueble(uso.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border-2 p-3 text-center transition-all",
                        usoInmueble === uso.id
                          ? "border-[#2563EB] bg-[#2563EB]/5 text-[#1B2B4B]"
                          : "border-[#E5E7EB] bg-white text-slate-500 hover:border-slate-300"
                      )}
                    >
                      <span className="text-xl">{uso.emoji}</span>
                      <span className="text-xs font-medium leading-tight">{uso.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <div className="space-y-2 relative">
                  <Label htmlFor="direccion" className="text-sm font-medium text-slate-700">Dirección del proyecto *</Label>
                  <div className="relative">
                    <Input
                      id="direccion"
                      value={direccion}
                      onChange={(e) => { setDireccion(e.target.value); setShowSuggestions(true); }}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      placeholder="Ej: Av. Mariscal López 1520"
                      className="border-[#E5E7EB] focus-visible:ring-[#2563EB]"
                    />
                    {showSuggestions && filteredSuggestions.length > 0 && (
                      <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-[#E5E7EB] rounded-lg shadow-lg overflow-hidden">
                        {filteredSuggestions.map((s, i) => (
                          <button
                            key={i}
                            className="w-full text-left px-3 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2 transition-colors"
                            onMouseDown={() => handleSelectAddress(s)}
                          >
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            {s.address}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="segundaCalle" className="text-sm font-medium text-slate-700">Segunda calle / Intersección</Label>
                  <Input id="segundaCalle" value={segundaCalle} onChange={(e) => setSegundaCalle(e.target.value)} placeholder="Ej: esq. Calle Palma" className="border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                </div>

                {showPisos && (
                  <div className="space-y-2">
                    <Label htmlFor="pisos" className="text-sm font-medium text-slate-700">Pisos / Niveles</Label>
                    <Input id="pisos" type="number" value={pisos} onChange={(e) => setPisos(e.target.value)} className="border-[#E5E7EB] focus-visible:ring-[#2563EB]" />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="matriculaCAP" className="text-sm font-medium text-slate-700">Matrícula CAP del arquitecto responsable</Label>
                <div className="flex items-center gap-3">
                  <Input
                    id="matriculaCAP"
                    value={matriculaCAP}
                    onChange={(e) => handleMatriculaChange(e.target.value)}
                    placeholder="Ej: CAP-12345"
                    className="border-[#E5E7EB] focus-visible:ring-[#2563EB] max-w-xs"
                  />
                  {matriculaStatus === "validating" && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-blue-500">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Validando...
                    </span>
                  )}
                  {matriculaStatus === "vigente" && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Matrícula vigente
                    </span>
                  )}
                  {matriculaStatus === "vencida" && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded-full px-3 py-1">
                      <XCircle className="w-3.5 h-3.5" />
                      Matrícula vencida
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">Opcional — si lo completás ahora validamos la vigencia automáticamente</p>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#2563EB]" />
                  Fecha objetivo de presentación
                </Label>
                <p className="text-xs text-slate-500 -mt-1">Opcional — te avisamos si se acerca la fecha y el expediente no está listo</p>
                <Input
                  type="date"
                  value={fechaObjetivo}
                  onChange={(e) => setFechaObjetivo(e.target.value)}
                  className="border-[#E5E7EB] focus-visible:ring-[#2563EB] w-full md:w-64"
                  min={new Date().toISOString().split("T")[0]}
                />
                {fechaObjetivo && (
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {(() => {
                      const d = new Date(fechaObjetivo + "T00:00:00");
                      const now = new Date(); now.setHours(0,0,0,0);
                      const diff = Math.ceil((d.getTime() - now.getTime()) / 86400000);
                      if (diff <= 0) return "La fecha ya pasó";
                      return `Faltan ${diff} día${diff !== 1 ? "s" : ""} para la presentación`;
                    })()}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#2563EB]" />
                  Ubicación en el mapa
                </Label>
                <p className="text-xs text-slate-500 -mt-1">Seleccioná una dirección o hacé clic en el mapa para marcar la ubicación</p>
                <div className="rounded-xl overflow-hidden border border-[#E5E7EB] shadow-sm" style={{ height: 280 }}>
                  <MapContainer
                    center={mapPosition}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={true}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationPicker position={mapPosition} onPositionChange={setMapPosition} />
                    <MapUpdater center={mapPosition} />
                  </MapContainer>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2">
                  <Navigation className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Coordenadas: {mapPosition[0].toFixed(6)}, {mapPosition[1].toFixed(6)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-slate-50 border-t border-[#E5E7EB] p-6 flex items-center justify-end">
              <Button
                onClick={goToStep2}
                disabled={isLoadingStep}
                className="bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white font-medium w-full md:w-auto h-12 px-8 text-base"
              >
                {isLoadingStep ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Consultando regulaciones municipales...</>
                ) : (
                  <>Continuar → Generar checklist</>
                )}
              </Button>
            </CardFooter>
          </Card>
        )}

        {activeStep === 2 && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 shrink-0">
                    <Sparkles className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1B2B4B]">
                      La IA generó tu checklist — <span className="text-[#2563EB]">{totalDocs} documentos</span> requeridos para {selectedConfig.label} en {municipioLabel || "Municipio"}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs">
                    <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span className="text-slate-600">~{estimatedDays} días hábiles</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs">
                    <DollarSign className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span className="text-slate-600">~Gs. {estimatedCost}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs">
                    <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span className="text-slate-600">{totalDocs} documentos</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-500">Progreso del expediente: {approvedCount} de {totalDocs} documentos aprobados</span>
                  <span className={cn("text-sm font-bold", docProgress === 100 ? "text-emerald-600" : "text-[#2563EB]")}>{docProgress}%</span>
                </div>
                <Progress value={docProgress} className="h-2" />
              </div>
            </div>

            {showCrossAnalysis && crossAnalysisResults.length > 0 && (
              <div className="bg-white border border-[#2563EB]/30 rounded-xl p-4 shadow-sm space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <BrainCircuit className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-sm font-semibold text-[#1B2B4B]">Resultado del análisis cruzado</span>
                </div>
                {crossAnalysisResults.map((r, ri) => (
                  <div key={ri} className={cn("flex items-start gap-2 text-xs py-1", r.type === "ok" ? "text-emerald-700" : "text-amber-700")}>
                    {r.type === "ok" ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" /> : <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                    <span>{r.text}</span>
                  </div>
                ))}
              </div>
            )}

            {showDiagnostic && diagnosticReport && (
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BrainCircuit className="w-5 h-5 text-[#2563EB]" />
                      <span className="text-base font-bold text-[#1B2B4B]">Diagnóstico del expediente</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5",
                        diagnosticReport.semaforo === "green" && "bg-emerald-100 text-emerald-700",
                        diagnosticReport.semaforo === "yellow" && "bg-amber-100 text-amber-700",
                        diagnosticReport.semaforo === "red" && "bg-red-100 text-red-700",
                      )}>
                        <span className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          diagnosticReport.semaforo === "green" && "bg-emerald-500",
                          diagnosticReport.semaforo === "yellow" && "bg-amber-500",
                          diagnosticReport.semaforo === "red" && "bg-red-500",
                        )} />
                        {diagnosticReport.semaforo === "green" ? "Listo para presentar" : diagnosticReport.semaforo === "yellow" ? "Requiere correcciones" : "No presentar aún"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20">
                      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                        <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" strokeWidth="6" />
                        <circle cx="40" cy="40" r="34" fill="none" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${diagnosticReport.scorePercent * 2.136} 213.6`}
                          className={cn(
                            diagnosticReport.semaforo === "green" && "stroke-emerald-500",
                            diagnosticReport.semaforo === "yellow" && "stroke-amber-500",
                            diagnosticReport.semaforo === "red" && "stroke-red-500",
                          )} />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[#1B2B4B]">{diagnosticReport.scorePercent}%</span>
                    </div>
                    <div className="flex-1 grid grid-cols-3 gap-3">
                      <div className="bg-emerald-50 rounded-lg p-2.5 text-center">
                        <p className="text-lg font-bold text-emerald-600">{diagnosticReport.documents.filter(d => d.status === "ok").length}</p>
                        <p className="text-[10px] text-emerald-600 font-medium">Aprobados</p>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-2.5 text-center">
                        <p className="text-lg font-bold text-amber-600">{diagnosticReport.observations.length}</p>
                        <p className="text-[10px] text-amber-600 font-medium">Observaciones</p>
                      </div>
                      <div className="bg-red-50 rounded-lg p-2.5 text-center">
                        <p className="text-lg font-bold text-red-600">{diagnosticReport.criticalErrors.length}</p>
                        <p className="text-[10px] text-red-600 font-medium">Errores críticos</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 border-b border-slate-100">
                  <h4 className="text-sm font-semibold text-[#1B2B4B] mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#2563EB]" />
                    Verificación regulatoria — {municipioLabel}
                  </h4>
                  <div className="space-y-1">
                    {diagnosticReport.regulatoryCheck.map((r, ri) => (
                      <div key={ri} className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                        <span className="text-slate-600 font-medium">{r.label}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500">{r.projectValue}</span>
                          <span className="text-slate-400">/ {r.limit}</span>
                          {r.status === "ok" && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          {r.status === "warning" && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                          {r.status === "error" && <XCircle className="w-4 h-4 text-red-500" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {diagnosticReport.criticalErrors.length > 0 && (
                  <div className="p-5 border-b border-slate-100">
                    <h4 className="text-sm font-semibold text-red-700 mb-2 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Errores críticos ({diagnosticReport.criticalErrors.length})
                    </h4>
                    <div className="space-y-1.5">
                      {diagnosticReport.criticalErrors.map((e, ei) => (
                        <div key={ei} className="text-xs text-red-700 bg-red-50 rounded-lg px-3 py-2 flex items-start gap-2">
                          <span className="text-red-400 mt-0.5">❌</span>
                          <span>{e}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {diagnosticReport.observations.length > 0 && (
                  <div className="p-5 border-b border-slate-100">
                    <h4 className="text-sm font-semibold text-amber-700 mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Observaciones ({diagnosticReport.observations.length})
                    </h4>
                    <div className="space-y-1.5">
                      {diagnosticReport.observations.map((o, oi) => (
                        <div key={oi} className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 flex items-start gap-2">
                          <span className="text-amber-400 mt-0.5">⚠️</span>
                          <span>{o}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-5 border-b border-slate-100">
                  <h4 className="text-sm font-semibold text-[#1B2B4B] mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#2563EB]" />
                    Recomendaciones ordenadas por prioridad
                  </h4>
                  <div className="space-y-2">
                    {diagnosticReport.recommendations.map((r, ri) => (
                      <div key={ri} className="flex items-start gap-3 text-xs bg-[#2563EB]/5 border border-[#2563EB]/10 rounded-lg px-3 py-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{ri + 1}</span>
                        <div className="flex-1">
                          <span className="text-[#1B2B4B] font-medium">{r.text}</span>
                          {r.estimatedDays && <span className="text-slate-400 ml-2">~{r.estimatedDays} día{r.estimatedDays > 1 ? "s" : ""}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Tiempo estimado para subsanar: <strong className="text-[#1B2B4B]">~{diagnosticReport.totalEstimatedDays} día{diagnosticReport.totalEstimatedDays > 1 ? "s" : ""} hábil{diagnosticReport.totalEstimatedDays > 1 ? "es" : ""}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <RefreshCw className="w-3 h-3" />
                    <span>Análisis #{1} — {new Date().toLocaleDateString("es-PY")}</span>
                  </div>
                </div>
              </div>
            )}

            <Card className="border-[#E5E7EB] shadow-sm overflow-hidden">
              <CardContent className="p-0 divide-y divide-slate-100">
                {allDocs.map((doc, i) => {
                  const key = `doc-${i}`;
                  const state = docStates[key] || { status: "pending" as DocStatus };
                  const isApproved = state.status === "approved";
                  const isWarning = state.status === "warning";
                  const isError = state.status === "error";
                  const isMemoria = doc.name === "Memoria descriptiva del proyecto";
                  const isSATI = doc.name === "Declaración Jurada SATI";
                  const hasResult = isApproved || isWarning || isError;

                  return (
                    <div key={i} className={cn(
                      "px-5 py-4 transition-colors",
                      isApproved && "bg-emerald-50/30",
                      isWarning && "bg-amber-50/30",
                      isError && "bg-red-50/40"
                    )}>
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                          isApproved ? "bg-emerald-500 border-emerald-500 text-white" :
                          isError ? "bg-red-500 border-red-500 text-white" :
                          isWarning ? "bg-amber-500 border-amber-500 text-white" :
                          "border-slate-200 bg-slate-50",
                        )}>
                          {isApproved && <CheckCircle2 className="w-3 h-3" />}
                          {isError && <XCircle className="w-3 h-3" />}
                          {isWarning && <AlertTriangle className="w-3 h-3" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <span className={cn("text-sm font-medium", isApproved ? "text-emerald-700" : isError ? "text-red-700" : isWarning ? "text-amber-700" : "text-[#1B2B4B]")}>{doc.name}</span>
                            <AiBadgeLabel type={doc.ai} />
                            {isError && doc.ai === "critical" && (
                              <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border bg-red-50 text-red-700 border-red-200">Crítico</span>
                            )}
                            {isApproved && (docUploadAttempts[key] || 0) > 1 && (
                              <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">Corregido ✓</span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed mb-2">{doc.detail}</p>

                          {state.status === "pending" && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400 italic">Pendiente de subir</span>
                              <div className="ml-auto flex gap-2">
                                {isMemoria && !memoriaGenerada && (
                                  <Button variant="outline" size="sm" className="shrink-0 text-xs h-8 gap-1.5 border-[#2563EB] text-[#2563EB]" onClick={simulateGenerateMemoria} disabled={generandoMemoria}>
                                    {generandoMemoria ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Generando...</> : <><Sparkles className="w-3.5 h-3.5" /> Generar con IA</>}
                                  </Button>
                                )}
                                {isSATI && (
                                  <Button variant="outline" size="sm" className="shrink-0 text-xs h-8 gap-1.5 border-[#2563EB] text-[#2563EB]" onClick={() => setShowSatiModal(true)}>
                                    <ClipboardList className="w-3.5 h-3.5" /> Pre-llenar formulario
                                  </Button>
                                )}
                                <Button variant="outline" size="sm" className="shrink-0 text-xs h-8 gap-1.5" onClick={() => simulateUpload(key, i)}>
                                  <UploadCloud className="w-3.5 h-3.5" /> Subir archivo
                                </Button>
                              </div>
                            </div>
                          )}

                          {state.status === "uploading" && (
                            <div className="flex items-center gap-3">
                              <div className="flex-1 max-w-xs">
                                <Progress value={55} className="h-1.5" />
                              </div>
                              <span className="text-xs text-blue-500">Subiendo archivo...</span>
                            </div>
                          )}

                          {state.status === "analyzing" && (
                            <div className="flex items-center gap-2">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-500" />
                              <span className="text-xs text-blue-500">
                                {(docUploadAttempts[key] || 0) > 1 ? "Re-analizando documento corregido..." : "Analizando con IA..."}
                              </span>
                            </div>
                          )}

                          {isApproved && (
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-1.5 text-xs text-emerald-600">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span className="font-medium">Documento válido</span>
                                </div>
                                {state.extractedData && (
                                  <p className="text-[11px] text-slate-500 mt-0.5 ml-5">{state.extractedData}</p>
                                )}
                              </div>
                              <Button variant="ghost" size="sm" className="shrink-0 text-xs h-7 text-slate-400 hover:text-slate-600" onClick={() => simulateUpload(key, i)}>
                                <RefreshCw className="w-3 h-3 mr-1" /> Reemplazar
                              </Button>
                            </div>
                          )}

                          {isWarning && (
                            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 space-y-2">
                              <div className="flex items-start gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-xs font-semibold text-amber-700">Observación detectada por la IA</p>
                                  <p className="text-xs text-amber-600 mt-0.5">{state.message}</p>
                                </div>
                              </div>
                              <div className="ml-6 space-y-1.5">
                                <button
                                  className="text-[11px] text-[#2563EB] hover:underline flex items-center gap-1"
                                  onClick={() => setExpandedHowToFix(prev => ({ ...prev, [key]: !prev[key] }))}
                                >
                                  {expandedHowToFix[key] ? "Ocultar instrucciones ↑" : "Cómo resolverlo →"}
                                </button>
                                {expandedHowToFix[key] && (
                                  <div className="text-[11px] text-slate-700 bg-white rounded-lg px-3 py-2 border border-amber-100 leading-relaxed">
                                    Revisá el documento y corregí la sección indicada. Volvé a subir el archivo actualizado para que la IA lo analice nuevamente.
                                  </div>
                                )}
                              </div>
                              <div className="flex justify-end pt-1">
                                <Button size="sm" className="text-xs h-8 gap-1.5 bg-amber-600 hover:bg-amber-700 text-white" onClick={() => simulateUpload(key, i)}>
                                  <UploadCloud className="w-3.5 h-3.5" /> Subir versión corregida
                                </Button>
                              </div>
                            </div>
                          )}

                          {isError && (
                            <div className="rounded-lg border border-red-200 bg-red-50 p-3 space-y-2">
                              <div className="flex items-start gap-2">
                                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-xs font-semibold text-red-700">Error detectado por la IA</p>
                                  <p className="text-xs text-red-600 mt-0.5">{state.message}</p>
                                </div>
                              </div>
                              <div className="ml-6 space-y-1.5">
                                <button
                                  className="text-[11px] text-[#2563EB] hover:underline flex items-center gap-1"
                                  onClick={() => setExpandedHowToFix(prev => ({ ...prev, [key]: !prev[key] }))}
                                >
                                  {expandedHowToFix[key] ? "Ocultar instrucciones ↑" : "¿Cómo corregirlo? →"}
                                </button>
                                {expandedHowToFix[key] && (
                                  <div className="text-[11px] text-slate-700 bg-white rounded-lg px-3 py-2 border border-red-100 leading-relaxed">
                                    <p className="font-medium mb-1">Para corregir este error:</p>
                                    <ol className="list-decimal list-inside space-y-0.5 text-slate-600">
                                      <li>Revisá el documento original y corregí el problema indicado</li>
                                      <li>Guardá el documento actualizado en tu computadora</li>
                                      <li>Hacé clic en "Subir versión corregida" para que la IA lo analice nuevamente</li>
                                    </ol>
                                  </div>
                                )}
                              </div>
                              <div className="flex justify-end pt-1">
                                <Button size="sm" className="text-xs h-8 gap-1.5 bg-red-600 hover:bg-red-700 text-white" onClick={() => simulateUpload(key, i)}>
                                  <UploadCloud className="w-3.5 h-3.5" /> Subir versión corregida
                                </Button>
                              </div>
                            </div>
                          )}

                          {isMemoria && memoriaGenerada && state.status === "pending" && (
                            <div className="mt-3 bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
                              <p className="text-xs font-medium text-[#1B2B4B]">Memoria descriptiva generada por IA</p>
                              <div className="text-[11px] text-slate-600 leading-relaxed bg-white rounded border border-slate-100 p-2.5 max-h-24 overflow-y-auto">
                                Se trata de un proyecto de {selectedConfig.label.toLowerCase()} ubicado en {direccion || "dirección del proyecto"}, {municipioLabel || "municipio"}. La superficie total del terreno es de {superficie || "—"} m². El proyecto contempla la construcción de {pisos || "1"} nivel(es)...
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="text-xs h-7 gap-1">
                                  <Download className="w-3 h-3" /> Descargar .docx
                                </Button>
                                <Button size="sm" className="text-xs h-7 gap-1 bg-[#2563EB]" onClick={() => {
                                  simulateUpload(key, i);
                                  setMemoriaGenerada(false);
                                  setMemoriaUsed(true);
                                }}>
                                  <CheckCircle2 className="w-3 h-3" /> Usar este documento
                                </Button>
                              </div>
                            </div>
                          )}

                          {hasResult && (
                            <div className="mt-2 pt-2 border-t border-slate-100">
                              <span className="text-[10px] text-slate-400">Analizado hace {Math.floor(Math.random() * 10) + 1} minutos</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <div className="flex items-center justify-center" title={uploadedCount < 2 ? "Subí al menos 2 documentos para el análisis cruzado" : undefined}>
              <Button
                onClick={simulateAnalyzeAll}
                disabled={uploadedCount < 2 || isAnalyzingAll}
                className={cn(
                  "gap-2",
                  uploadedCount < 2
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed hover:bg-slate-200"
                    : "bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white"
                )}
              >
                {isAnalyzingAll ? (
                  <><Loader2 className="w-4 h-4 animate-spin" />Cruzando datos entre documentos...</>
                ) : (
                  <><BrainCircuit className="w-4 h-4" />Analizar proyecto completo</>
                )}
              </Button>
            </div>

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
                Ver resumen del expediente <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {showSatiModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between p-5 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-[#1B2B4B]">Declaración Jurada SATI — Pre-llenada</h3>
                    <button onClick={() => setShowSatiModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-xs text-slate-500">Los datos fueron pre-llenados con la información del proyecto. Revisá y corregí si es necesario.</p>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Nombre del proyecto</Label>
                        <Input value={nombre || "—"} className="bg-slate-50 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Tipo de obra</Label>
                        <Input value={selectedConfig.label} className="bg-slate-50 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Dirección</Label>
                        <Input value={direccion || "—"} className="bg-slate-50 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Superficie (m²)</Label>
                        <Input value={superficie || "—"} className="bg-slate-50 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Cuenta catastral</Label>
                        <Input value={padronCatastral || "—"} className="bg-slate-50 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-slate-600">Municipio</Label>
                        <Input value={municipioLabel || "—"} className="bg-slate-50 text-sm" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 p-5 border-t border-slate-100">
                    <Button variant="outline" onClick={() => setShowSatiModal(false)}>Cancelar</Button>
                    <Button className="bg-[#1B2B4B] text-white gap-2" onClick={() => { setShowSatiModal(false); setSatiPreFilled(true); if (satiDocIndex >= 0) simulateUpload(`doc-${satiDocIndex}`, satiDocIndex); }}>
                      <Download className="w-4 h-4" /> Descargar PDF y usar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeStep === 3 && (
          <div className="space-y-6">
            <Card className="border-[#E5E7EB] shadow-sm rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-white border-b border-[#E5E7EB] pb-5">
                <CardTitle className="text-lg font-bold text-[#1B2B4B]">Resumen del expediente</CardTitle>
                <CardDescription>Estado de tu carpeta para presentar en la municipalidad</CardDescription>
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
                        <span className="font-medium text-[#1B2B4B]">{nombre || "—"}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Tipo de permiso</span>
                        <span className="font-medium text-[#1B2B4B]">{selectedConfig.emoji} {selectedConfig.label}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Tipo de obra</span>
                        <span className="font-medium text-[#1B2B4B]">{tiposObra.find(t => t.id === tipoObra)?.label || "—"}</span>
                      </div>
                      {tipoPermiso === "comercial" && (
                        <div className="flex justify-between py-1.5 border-b border-slate-50">
                          <span className="text-slate-500">Rubro</span>
                          <span className="font-medium text-[#1B2B4B]">{rubro || <span className="text-slate-300">—</span>}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Municipio</span>
                        <span className="font-medium text-[#1B2B4B] flex items-center gap-1"><MapPin className="w-3 h-3" />{municipioLabel || "—"}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Dirección</span>
                        <span className="font-medium text-[#1B2B4B]">{direccion || "—"}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Coordenadas</span>
                        <span className="font-medium text-[#1B2B4B] flex items-center gap-1"><Navigation className="w-3 h-3" />{mapPosition[0].toFixed(4)}, {mapPosition[1].toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Superficie</span>
                        <span className="font-medium text-[#1B2B4B]">{superficie || "—"} m²</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Cuenta catastral</span>
                        <span className={cn("font-medium", padronCatastral ? "text-[#1B2B4B]" : "text-slate-300")}>{padronCatastral || "—"}</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Uso del inmueble</span>
                        <span className="font-medium text-[#1B2B4B]">{usosInmueble.find(u => u.id === usoInmueble)?.label || "—"}</span>
                      </div>
                      {showPisos && (
                        <div className="flex justify-between py-1.5 border-b border-slate-50">
                          <span className="text-slate-500">Pisos</span>
                          <span className="font-medium text-[#1B2B4B]">{pisos}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-1.5">
                        <span className="text-slate-500">Matrícula CAP</span>
                        <span className={cn("font-medium flex items-center gap-1.5", matriculaCAP ? "text-[#1B2B4B]" : "text-slate-300")}>
                          {matriculaCAP || "—"}
                          {matriculaStatus === "vigente" && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                          {matriculaStatus === "vencida" && <XCircle className="w-3 h-3 text-red-500" />}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#2563EB]" />
                      Estado del expediente
                    </h3>
                    <div className="flex items-center gap-3 bg-slate-50 rounded-lg px-4 py-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-slate-500">Documentos aprobados</span>
                          <span className={cn("text-sm font-bold", docProgress === 100 ? "text-emerald-600" : docProgress >= 50 ? "text-[#2563EB]" : "text-amber-600")}>{approvedCount}/{totalDocs}</span>
                        </div>
                        <Progress value={docProgress} className="h-2" />
                      </div>
                    </div>
                    <div className="space-y-1.5 max-h-[280px] overflow-y-auto">
                      {allDocs.map((doc, i) => {
                        const state = docStates[`doc-${i}`];
                        const status = state?.status || "pending";
                        return (
                          <div key={i} className="flex items-center gap-2 text-xs py-1">
                            {status === "approved" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                            {status === "warning" && <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                            {status === "error" && <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />}
                            {(status === "pending" || status === "uploading" || status === "analyzing") && (
                              <div className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0" />
                            )}
                            <span className={cn(
                              status === "approved" ? "text-slate-600" :
                              status === "error" ? "text-red-700" :
                              status === "warning" ? "text-amber-700" :
                              "text-slate-400"
                            )}>{doc.name}</span>
                            {doc.ai === "critical" && status !== "approved" && (
                              <span className="text-[10px] text-red-500 font-medium ml-auto">Crítico</span>
                            )}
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
                    <p className="text-sm font-bold text-[#1B2B4B]">~{estimatedDays} días hábiles</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <DollarSign className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Tasa estimada</p>
                    <p className="text-sm font-bold text-[#1B2B4B]">Gs. {estimatedCost}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center col-span-2 md:col-span-1">
                    <BrainCircuit className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                    <p className="text-xs text-slate-500">Prob. aprobación</p>
                    {criticalMissing.length > 0 ? (
                      <p className="text-[11px] text-red-500 leading-tight mt-1">Completá los documentos críticos primero</p>
                    ) : approvedCount === totalDocs && totalDocs > 0 ? (
                      <p className="text-sm font-bold text-emerald-600">91%</p>
                    ) : approvedCount > 0 ? (
                      <p className="text-sm font-bold text-amber-600" title="Basado en documentos aprobados hasta ahora">{Math.min(Math.round((approvedCount / totalDocs) * 91), 89)}%</p>
                    ) : (
                      <p className="text-[11px] text-slate-400 leading-tight mt-1">Completá el expediente para ver la probabilidad</p>
                    )}
                  </div>
                </div>

                {aiRecommendations.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
                    <h4 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-2">
                      <BrainCircuit className="w-4 h-4 text-amber-600" />
                      Recomendaciones de la IA antes de presentar
                    </h4>
                    {aiRecommendations.map((rec, ri) => (
                      <div key={ri} className="flex items-start justify-between gap-2 py-1">
                        <div className={cn("flex items-start gap-2 text-xs", rec.type === "error" ? "text-red-700" : "text-amber-700")}>
                          {rec.type === "error" ? <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> : <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />}
                          <span>{rec.text}</span>
                        </div>
                        {rec.docIndex >= 0 && (
                          <button className="text-[11px] text-[#2563EB] hover:underline whitespace-nowrap shrink-0" onClick={() => setActiveStep(2)}>
                            Ir al documento →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {aiRecommendations.length === 0 && analyzedCount > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm text-emerald-700">La IA no detectó problemas. Tu expediente está en orden.</span>
                  </div>
                )}

                {criticalMissing.length > 0 && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-700">
                        Faltan {criticalMissing.length} documento{criticalMissing.length > 1 ? "s" : ""} crítico{criticalMissing.length > 1 ? "s" : ""}. Sin ellos la municipalidad rechaza el expediente automáticamente.
                      </p>
                      <Button variant="outline" size="sm" className="mt-2 text-xs text-red-600 border-red-300" onClick={() => setActiveStep(2)}>
                        Volver a completar documentos
                      </Button>
                    </div>
                  </div>
                )}

                {criticalMissing.length === 0 && pendingCount > 0 && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">
                      Podés presentar pero te recomendamos completar {pendingCount} documento{pendingCount > 1 ? "s" : ""} adicional{pendingCount > 1 ? "es" : ""} para aumentar las chances de aprobación.
                    </p>
                  </div>
                )}

                {criticalMissing.length === 0 && pendingCount === 0 && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-700">
                      Tu expediente está completo. Podés descargar la carpeta y presentarla en la municipalidad.
                    </p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="bg-slate-50 border-t border-[#E5E7EB] p-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                <Button variant="ghost" onClick={goBack} className="text-slate-600 hover:text-[#1B2B4B]">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Volver a documentos
                </Button>
                <div className="flex items-center gap-3">
                  <Button variant="outline" className="text-slate-600 gap-2">
                    <Download className="w-4 h-4" /> Descargar checklist
                  </Button>
                  <Button
                    onClick={() => setShowDownloadModal(true)}
                    className="bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 text-white font-medium px-6 gap-2"
                  >
                    <Download className="w-4 h-4" /> Descargar carpeta completa
                  </Button>
                </div>
              </CardFooter>
            </Card>

            <p className="text-center text-xs text-slate-400 px-4">
              SmartPermit te ayuda a preparar tu expediente. La presentación en la municipalidad la realizás personalmente o a través de tu gestor de confianza.
            </p>

            {showDownloadModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
                  <div className="flex items-center justify-between p-5 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-[#1B2B4B]">¿Qué querés descargar?</h3>
                    <button onClick={() => setShowDownloadModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                  </div>
                  <div className="p-5 space-y-3">
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                      <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
                      <div>
                        <p className="text-sm font-medium text-[#1B2B4B]">📋 Checklist del expediente</p>
                        <p className="text-xs text-slate-500">PDF con la lista de documentos y su estado</p>
                      </div>
                    </label>
                    {(memoriaGenerada || memoriaUsed) && (
                      <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                        <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
                        <div>
                          <p className="text-sm font-medium text-[#1B2B4B]">📄 Memoria descriptiva generada por IA</p>
                          <p className="text-xs text-slate-500">.docx listo para imprimir</p>
                        </div>
                      </label>
                    )}
                    {satiPreFilled && (
                      <label className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                        <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
                        <div>
                          <p className="text-sm font-medium text-[#1B2B4B]">📝 Declaración Jurada SATI pre-llenada</p>
                          <p className="text-xs text-slate-500">PDF con datos del proyecto</p>
                        </div>
                      </label>
                    )}
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/5 hover:bg-[#2563EB]/10 cursor-pointer transition-colors">
                      <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
                      <div>
                        <p className="text-sm font-medium text-[#1B2B4B]">📦 Todo junto (.zip)</p>
                        <p className="text-xs text-slate-500">Incluye checklist + formularios + resumen</p>
                      </div>
                    </label>
                  </div>
                  <div className="flex justify-end gap-2 p-5 border-t border-slate-100">
                    <Button variant="outline" onClick={() => setShowDownloadModal(false)}>Cancelar</Button>
                    <Button className="bg-[#1B2B4B] text-white gap-2" onClick={() => setShowDownloadModal(false)}>
                      <Download className="w-4 h-4" /> Descargar seleccionados
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
