import { useState, useRef, useCallback } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Upload,
  RefreshCw,
  Download,
  Share2,
  FileText,
  MapPin,
  ChevronDown,
  BrainCircuit,
  Sparkles,
  ExternalLink,
  Loader2,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";

type DocStatus = "ok" | "warning" | "error" | "pending";

interface DocItem {
  id: number;
  name: string;
  status: DocStatus;
  file: string | null;
  note: string | null;
  expires: string | null;
  category: "required" | "certificate" | "municipal" | "professional";
}

interface AnalysisResult {
  critical: string[];
  warnings: string[];
  recommendations: string[];
  estimatedDays: number;
  date: string;
}

interface HistoryEntry {
  date: string;
  score: number;
  resolved: number;
  new: number;
  totalIssues: number;
}

const projectBase = {
  id: "TRM-001",
  name: "Edificio Palma 340",
  municipality: "Asunción",
  type: "Construcción",
  createdAt: "15 Mar 2025",
  architect: { name: "Arq. María González", cap: "CAP-4521" },
};

const initialDocuments: DocItem[] = [
  { id: 1, name: "Plano arquitectónico", status: "ok", file: "plano_palma340.pdf", note: null, expires: null, category: "required" },
  { id: 2, name: "Memoria descriptiva", status: "ok", file: "memoria.pdf", note: null, expires: null, category: "required" },
  { id: 3, name: "Certificado catastral", status: "ok", file: "catastro.pdf", note: null, expires: null, category: "certificate" },
  { id: 4, name: "ESSAP", status: "warning", file: "essap.pdf", note: "Vence el 30 Abr 2025 — renovalo antes de presentar", expires: "30 Abr 2025", category: "certificate" },
  { id: 5, name: "ANDE", status: "ok", file: "ande.pdf", note: null, expires: null, category: "certificate" },
  { id: 6, name: "Impuesto inmobiliario", status: "error", file: null, note: "Documento no subido", expires: null, category: "municipal" },
  { id: 7, name: "Firma profesional en plano", status: "error", file: null, note: "No se detectó firma en el plano subido", expires: null, category: "professional" },
  { id: 8, name: "Derechos municipales", status: "pending", file: null, note: null, expires: null, category: "municipal" },
];

const initialAnalysis: AnalysisResult = {
  critical: [
    "Impuesto inmobiliario no presentado",
    "Firma profesional no detectada en plano arquitectónico",
  ],
  warnings: [
    "ESSAP vence en 29 días — renovar antes de presentar",
    "Retiro frontal declarado (2.5m) está por debajo del mínimo requerido (3m)",
  ],
  recommendations: [
    "Subir impuesto inmobiliario al día",
    "Firmar digitalmente el plano o subir versión con firma escaneada",
    "Renovar certificado ESSAP antes del 30 de abril",
    "Corregir retiro frontal en memoria descriptiva",
  ],
  estimatedDays: 5,
  date: "31 Mar 2025 — 14:32hs",
};

const initialHistory: HistoryEntry[] = [
  { date: "31 Mar 2025 — 14:32hs", score: 60, resolved: 0, new: 4, totalIssues: 4 },
  { date: "28 Mar 2025 — 09:15hs", score: 40, resolved: 2, new: 2, totalIssues: 4 },
  { date: "20 Mar 2025 — 11:00hs", score: 25, resolved: 0, new: 6, totalIssues: 6 },
];

function formatNow(): string {
  const d = new Date();
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  const h = d.getHours().toString().padStart(2, "0");
  const m = d.getMinutes().toString().padStart(2, "0");
  return `${day} ${month} ${year} — ${h}:${m}hs`;
}

function simulateUploadResult(doc: DocItem): DocItem {
  const fakeNames: Record<string, string> = {
    "Impuesto inmobiliario": "impuesto_inmob_2025.pdf",
    "Firma profesional en plano": "plano_firmado_v2.pdf",
    "Derechos municipales": "derechos_mun_asuncion.pdf",
    "ESSAP": "essap_renovado.pdf",
  };
  const fileName = fakeNames[doc.name] || `${doc.name.toLowerCase().replace(/\s+/g, "_")}.pdf`;

  if (doc.name === "ESSAP") {
    const r = Math.random();
    if (r < 0.4) {
      return { ...doc, file: fileName, status: "ok", note: null, expires: null };
    }
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + Math.floor(Math.random() * 45) + 15);
    const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const expStr = `${futureDate.getDate()} ${months[futureDate.getMonth()]} ${futureDate.getFullYear()}`;
    const daysLeft = Math.floor((futureDate.getTime() - Date.now()) / 86400000);
    if (daysLeft <= 30) {
      return { ...doc, file: fileName, status: "warning", note: `Vence el ${expStr} — renovalo antes de presentar`, expires: expStr };
    }
    return { ...doc, file: fileName, status: "ok", note: null, expires: expStr };
  }

  if (doc.name === "Firma profesional en plano") {
    const r = Math.random();
    if (r < 0.6) {
      return { ...doc, file: fileName, status: "ok", note: null };
    }
    return { ...doc, file: fileName, status: "error", note: "No se detectó firma válida en el documento subido" };
  }

  return { ...doc, file: fileName, status: "ok", note: null };
}

function runAnalysisEngine(docs: DocItem[]): { analysis: AnalysisResult; score: number } {
  const critical: string[] = [];
  const warnings: string[] = [];
  const recommendations: string[] = [];

  for (const doc of docs) {
    if (doc.status === "error" && !doc.file) {
      critical.push(`${doc.name} no presentado`);
      recommendations.push(`Subir ${doc.name.toLowerCase()} al día`);
    } else if (doc.status === "error" && doc.file) {
      critical.push(`${doc.name}: el documento subido presenta problemas — ${doc.note || "verificar contenido"}`);
      recommendations.push(`Corregir y resubir ${doc.name.toLowerCase()}`);
    }
  }

  for (const doc of docs) {
    if (doc.status === "warning" && doc.expires) {
      const daysMatch = doc.note?.match(/(\d+) días/);
      const daysLeft = daysMatch ? parseInt(daysMatch[1]) : 30;
      warnings.push(`${doc.name} vence en ${daysLeft} días — renovar antes de presentar`);
      recommendations.push(`Renovar ${doc.name} antes del vencimiento`);
    }
  }

  for (const doc of docs) {
    if (doc.status === "pending") {
      warnings.push(`${doc.name} aún no fue subido — pendiente de carga`);
      recommendations.push(`Subir ${doc.name.toLowerCase()}`);
    }
  }

  const retiroIssue = Math.random() < 0.6;
  if (retiroIssue && docs.some(d => d.name === "Memoria descriptiva" && d.status === "ok")) {
    warnings.push("Retiro frontal declarado (2.5m) está por debajo del mínimo requerido (3m)");
    recommendations.push("Corregir retiro frontal en memoria descriptiva");
  }

  const totalDocs = docs.length;
  const okDocs = docs.filter(d => d.status === "ok").length;
  const warnDocs = docs.filter(d => d.status === "warning").length;
  const baseScore = Math.round((okDocs / totalDocs) * 80 + (warnDocs / totalDocs) * 10);
  const issueDeduction = critical.length * 5 + warnings.length * 2;
  const score = Math.max(5, Math.min(100, baseScore + 20 - issueDeduction));

  const estimatedDays = critical.length * 2 + warnings.length;

  return {
    analysis: {
      critical,
      warnings,
      recommendations,
      estimatedDays: Math.max(1, estimatedDays),
      date: formatNow(),
    },
    score,
  };
}

const statusIcon: Record<DocStatus, JSX.Element> = {
  ok: <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />,
  warning: <AlertTriangle className="w-5 h-5 text-[#D97706]" />,
  error: <XCircle className="w-5 h-5 text-[#DC2626]" />,
  pending: <div className="w-5 h-5 rounded border-2 border-[#9CA3AF]" />,
};

function getSemaforoColor(score: number) {
  if (score >= 80) return { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500", label: "Listo para presentar" };
  if (score >= 40) return { bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-500", label: "Requiere correcciones" };
  return { bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500", label: "No presentar aún" };
}

function getProjectStatus(score: number) {
  if (score >= 80) return "Listo para presentar";
  if (score >= 40) return "En preparación";
  return "Requiere atención";
}

export default function ProjectDocuments() {
  const [docs, setDocs] = useState<DocItem[]>(initialDocuments);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult>(initialAnalysis);
  const [score, setScore] = useState(60);
  const [history, setHistory] = useState<HistoryEntry[]>(initialHistory);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [userHasAnalyzed, setUserHasAnalyzed] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [lastAnalysisDate, setLastAnalysisDate] = useState("31 Mar 2025 — 14:32hs");
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const semaforo = getSemaforoColor(score);
  const projectStatus = getProjectStatus(score);

  const okCount = docs.filter(d => d.status === "ok").length;
  const warnCount = docs.filter(d => d.status === "warning").length;
  const errCount = docs.filter(d => d.status === "error").length;
  const pendCount = docs.filter(d => d.status === "pending").length;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  }, []);

  const handleFileUpload = useCallback((docId: number) => {
    setDocs(prev => prev.map(d => {
      if (d.id !== docId) return d;
      const updated = simulateUploadResult(d);
      return updated;
    }));
    const doc = docs.find(d => d.id === docId);
    showToast(`"${doc?.name}" subido correctamente`);
  }, [docs, showToast]);

  const handleAnalyze = useCallback(() => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const prevIssueCount = currentAnalysis.critical.length + currentAnalysis.warnings.length;

      const { analysis, score: newScore } = runAnalysisEngine(docs);
      const newIssueCount = analysis.critical.length + analysis.warnings.length;

      const resolved = Math.max(0, prevIssueCount - newIssueCount);
      const newIssues = Math.max(0, newIssueCount - prevIssueCount + resolved);

      const historyEntry: HistoryEntry = {
        date: analysis.date,
        score: newScore,
        resolved,
        new: newIssues,
        totalIssues: newIssueCount,
      };

      setCurrentAnalysis(analysis);
      setScore(newScore);
      setLastAnalysisDate(analysis.date);
      setHistory(prev => [historyEntry, ...prev]);
      setIsAnalyzing(false);
      setUserHasAnalyzed(true);
      setHistoryOpen(true);
    }, 2500);
  }, [isAnalyzing, docs, currentAnalysis]);

  const handleDownloadChecklist = useCallback(() => {
    const statusLabel = (s: DocStatus) => s === "ok" ? "✓ OK" : s === "warning" ? "⚠ Advertencia" : s === "error" ? "✗ Error" : "○ Pendiente";
    const lines = [
      `SMARTPERMIT — CHECKLIST DE DOCUMENTOS`,
      `${"=".repeat(50)}`,
      `Proyecto: ${projectBase.name}`,
      `ID: ${projectBase.id}`,
      `Municipio: ${projectBase.municipality}`,
      `Tipo: ${projectBase.type}`,
      `Fecha: ${new Date().toLocaleDateString("es-PY")}`,
      `Score: ${score}%`,
      ``,
      `DOCUMENTOS`,
      `${"-".repeat(50)}`,
      ...docs.map(d => {
        let line = `  ${statusLabel(d.status)}  ${d.name}`;
        if (d.file) line += `  →  ${d.file}`;
        if (d.note) line += `\n          Nota: ${d.note}`;
        return line;
      }),
      ``,
      `RESUMEN`,
      `${"-".repeat(50)}`,
      `  OK: ${okCount}  |  Advertencias: ${warnCount}  |  Errores: ${errCount}  |  Pendientes: ${pendCount}`,
      ``,
      `ANÁLISIS IA`,
      `${"-".repeat(50)}`,
      ...(currentAnalysis.critical.length > 0 ? [`  Errores críticos:`,...currentAnalysis.critical.map((c, i) => `    ${i + 1}. ${c}`)] : []),
      ...(currentAnalysis.warnings.length > 0 ? [`  Advertencias:`,...currentAnalysis.warnings.map((w, i) => `    ${i + 1}. ${w}`)] : []),
      ...(currentAnalysis.recommendations.length > 0 ? [`  Recomendaciones:`,...currentAnalysis.recommendations.map((r, i) => `    ${i + 1}. ${r}`)] : []),
      ``,
      `Generado por Smartpermit — ${new Date().toLocaleString("es-PY")}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `checklist_${projectBase.id}_${projectBase.name.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Checklist descargado");
  }, [docs, score, okCount, warnCount, errCount, pendCount, currentAnalysis, showToast]);

  const handleDownloadExpediente = useCallback(() => {
    const uploadedDocs = docs.filter(d => d.file);
    const manifest = [
      `SMARTPERMIT — EXPEDIENTE COMPLETO`,
      `${"=".repeat(50)}`,
      `Proyecto: ${projectBase.name} (${projectBase.id})`,
      `Municipio: ${projectBase.municipality}`,
      `Fecha de generación: ${new Date().toLocaleString("es-PY")}`,
      `Score actual: ${score}%`,
      ``,
      `ARCHIVOS INCLUIDOS (${uploadedDocs.length} de ${docs.length})`,
      `${"-".repeat(50)}`,
      ...uploadedDocs.map((d, i) => `  ${i + 1}. ${d.name} → ${d.file}`),
      ``,
      ...(docs.filter(d => !d.file).length > 0 ? [
        `DOCUMENTOS FALTANTES`,
        `${"-".repeat(50)}`,
        ...docs.filter(d => !d.file).map(d => `  ○ ${d.name}`),
        ``,
      ] : []),
      `Nota: En un entorno real, este archivo ZIP contendría`,
      `todos los documentos listados arriba.`,
      ``,
      `Generado por Smartpermit`,
    ];
    const blob = new Blob([manifest.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expediente_${projectBase.id}_${projectBase.name.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Expediente descargado");
  }, [docs, score, showToast]);

  const handleShare = () => {
    navigator.clipboard?.writeText(`https://app.smartpermit.com/shared/${projectBase.id}`).catch(() => {});
    showToast("Link copiado al portapapeles");
  };

  return (
    <AppLayout
      title={projectBase.name}
      breadcrumbs={[
        { label: "Mis Trámites", href: "/seguimiento" },
        { label: projectBase.name },
      ]}
    >
      <div className="max-w-4xl mx-auto pb-32 space-y-6">

        <div className="bg-white border border-[#E5E5E5] rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-start gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <h1 className="text-2xl font-bold text-[#1B2B4B]">{projectBase.name}</h1>
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold border", semaforo.bg, semaforo.text)}>
                  {projectStatus}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{projectBase.municipality}</span>
                <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />{projectBase.type}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Creado: {projectBase.createdAt}</span>
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{projectBase.architect.name} · {projectBase.architect.cap}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Último análisis: {lastAnalysisDate}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-[72px] h-[72px]">
                <svg className="w-[72px] h-[72px] -rotate-90" viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r="30" fill="none" stroke="#e5e7eb" strokeWidth="6" />
                  <circle cx="36" cy="36" r="30" fill="none" strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={`${score * 1.884} 188.4`}
                    className={cn(
                      "transition-all duration-700",
                      score >= 80 ? "stroke-emerald-500" : score >= 40 ? "stroke-amber-500" : "stroke-red-500"
                    )} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[#1B2B4B]">{score}%</span>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors",
                  isAnalyzing ? "bg-[#2563EB]/70 cursor-not-allowed" : "bg-[#2563EB] hover:bg-[#1d4ed8]"
                )}
              >
                {isAnalyzing ? (
                  <><Loader2 className="w-4 h-4 animate-spin" />Analizando...</>
                ) : userHasAnalyzed ? (
                  <><RefreshCw className="w-4 h-4" />Re-analizar proyecto</>
                ) : (
                  <><BrainCircuit className="w-4 h-4" />Analizar proyecto</>
                )}
              </button>
            </div>
          </div>

          <div className={cn("flex items-center gap-1.5 mt-4 px-3 py-2 rounded-lg text-xs font-semibold w-fit transition-colors", semaforo.bg, semaforo.text)}>
            <span className={cn("w-2.5 h-2.5 rounded-full", semaforo.dot)} />
            {semaforo.label}
          </div>
        </div>

        <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1B2B4B]">Checklist de documentos</h2>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />{okCount} OK</span>
              <span className="flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />{warnCount}</span>
              <span className="flex items-center gap-1"><XCircle className="w-3.5 h-3.5 text-[#DC2626]" />{errCount}</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded border border-[#9CA3AF]" />{pendCount}</span>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {docs.map((doc) => (
              <div key={doc.id} className={cn(
                "px-6 py-4 flex items-start gap-4 transition-colors",
                doc.status === "error" && "bg-red-50/40",
                doc.status === "warning" && "bg-amber-50/30",
              )}>
                <div className="mt-0.5 shrink-0">{statusIcon[doc.status]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-[#1B2B4B]">{doc.name}</span>
                    {doc.expires && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />Vence: {doc.expires}
                      </span>
                    )}
                  </div>
                  {doc.file && (
                    <button className="text-xs text-[#2563EB] hover:underline mt-1 flex items-center gap-1">
                      <FileText className="w-3 h-3" />{doc.file}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                  {doc.note && (
                    <p className={cn(
                      "text-xs mt-1.5 flex items-start gap-1",
                      doc.status === "error" ? "text-[#DC2626]" : "text-[#D97706]"
                    )}>
                      {doc.status === "error" ? <XCircle className="w-3 h-3 shrink-0 mt-0.5" /> : <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />}
                      {doc.note}
                    </p>
                  )}
                </div>
                <div className="shrink-0">
                  <input
                    ref={el => { fileInputRefs.current[doc.id] = el; }}
                    type="file"
                    className="hidden"
                    accept=".pdf,.jpg,.png"
                    onChange={() => handleFileUpload(doc.id)}
                  />
                  <button
                    onClick={() => fileInputRefs.current[doc.id]?.click()}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                      doc.file
                        ? "text-slate-500 border border-slate-200 hover:bg-slate-50"
                        : "text-[#2563EB] border border-[#2563EB]/30 bg-[#2563EB]/5 hover:bg-[#2563EB]/10"
                    )}
                  >
                    <Upload className="w-3 h-3" />
                    {doc.file ? "Reemplazar" : "Subir"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1B2B4B] flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-[#2563EB]" />
                Resultado del último análisis IA
              </h2>
              <span className="text-xs text-slate-400">{currentAnalysis.date}</span>
            </div>
          </div>
          <div className="p-6 space-y-5">
            {currentAnalysis.critical.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#DC2626] flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />Errores críticos ({currentAnalysis.critical.length})
                </h3>
                {currentAnalysis.critical.map((e, i) => (
                  <div key={i} className="text-xs text-[#DC2626] bg-red-50 rounded-lg px-3 py-2.5 flex items-start gap-2">
                    <span className="mt-0.5">❌</span><span>{e}</span>
                  </div>
                ))}
              </div>
            )}

            {currentAnalysis.warnings.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#D97706] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />Observaciones ({currentAnalysis.warnings.length})
                </h3>
                {currentAnalysis.warnings.map((w, i) => (
                  <div key={i} className="text-xs text-[#D97706] bg-amber-50 rounded-lg px-3 py-2.5 flex items-start gap-2">
                    <span className="mt-0.5">⚠️</span><span>{w}</span>
                  </div>
                ))}
              </div>
            )}

            {currentAnalysis.critical.length === 0 && currentAnalysis.warnings.length === 0 && (
              <div className="flex items-center gap-3 py-4 px-5 bg-emerald-50 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">Sin errores ni observaciones</p>
                  <p className="text-xs text-emerald-600 mt-0.5">El expediente está listo para ser presentado ante la municipalidad.</p>
                </div>
              </div>
            )}

            {currentAnalysis.recommendations.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />Recomendaciones ordenadas por prioridad
                </h3>
                {currentAnalysis.recommendations.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs bg-[#2563EB]/5 border border-[#2563EB]/10 rounded-lg px-3 py-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                    <span className="text-[#1B2B4B] font-medium">{r}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-4 py-3">
              <Clock className="w-4 h-4 text-[#2563EB]" />
              {currentAnalysis.critical.length === 0 && currentAnalysis.warnings.length === 0 ? (
                <span>Expediente completo — <strong className="text-emerald-700">listo para presentar</strong></span>
              ) : (
                <span>Tiempo estimado para subsanar: <strong className="text-[#1B2B4B]">~{currentAnalysis.estimatedDays} día{currentAnalysis.estimatedDays > 1 ? "s" : ""} hábil{currentAnalysis.estimatedDays > 1 ? "es" : ""}</strong></span>
              )}
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-2 text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 rounded-lg px-4 py-2.5 hover:bg-[#2563EB]/5 transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Analizando...</>
              ) : userHasAnalyzed ? (
                <><RefreshCw className="w-4 h-4" />Re-analizar proyecto</>
              ) : (
                <><BrainCircuit className="w-4 h-4" />Analizar proyecto</>
              )}
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#E5E5E5] rounded-xl overflow-hidden">
          <button
            onClick={() => setHistoryOpen(!historyOpen)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <h2 className="text-base font-bold text-[#1B2B4B] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#2563EB]" />
              Historial de análisis ({history.length})
            </h2>
            <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", historyOpen && "rotate-180")} />
          </button>
          {historyOpen && (
            <div className="px-6 pb-4 space-y-2">
              {history.map((h, i) => {
                const hSem = getSemaforoColor(h.score);
                return (
                  <div key={`${h.date}-${i}`} className="flex items-center gap-4 py-3 px-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div className="relative w-10 h-10 shrink-0">
                      <svg className="w-10 h-10 -rotate-90" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="16" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                        <circle cx="20" cy="20" r="16" fill="none" strokeWidth="3" strokeLinecap="round"
                          strokeDasharray={`${h.score * 1.005} 100.5`}
                          className={cn(
                            h.score >= 80 ? "stroke-emerald-500" : h.score >= 40 ? "stroke-amber-500" : "stroke-red-500"
                          )} />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#1B2B4B]">{h.score}%</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#1B2B4B]">{h.date}</span>
                        {i === 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#2563EB]/10 text-[#2563EB] font-semibold">Actual</span>}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        {h.resolved > 0 && <span className="text-emerald-600">✓ {h.resolved} resuelto{h.resolved > 1 ? "s" : ""}</span>}
                        {h.new > 0 && <span className="text-red-500">+ {h.new} nuevo{h.new > 1 ? "s" : ""}</span>}
                        {h.resolved === 0 && h.new === 0 && i > 0 && <span className="text-slate-400">Sin cambios</span>}
                        <span className="text-slate-400">· {h.totalIssues} problema{h.totalIssues !== 1 ? "s" : ""} total{h.totalIssues !== 1 ? "es" : ""}</span>
                      </div>
                    </div>
                    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-semibold", hSem.bg, hSem.text)}>
                      {hSem.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] z-30">
        <div className="max-w-4xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleDownloadChecklist}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#1B2B4B] border border-slate-200 hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center"
          >
            <Download className="w-4 h-4" />Descargar checklist PDF
          </button>
          <button
            onClick={handleDownloadExpediente}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 transition-colors w-full sm:w-auto justify-center"
          >
            <Download className="w-4 h-4" />Descargar expediente completo
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 hover:bg-[#2563EB]/5 transition-colors w-full sm:w-auto justify-center"
          >
            <Share2 className="w-4 h-4" />Compartir con cliente
          </button>
        </div>
      </div>

      {toastVisible && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#1B2B4B] text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}
    </AppLayout>
  );
}
