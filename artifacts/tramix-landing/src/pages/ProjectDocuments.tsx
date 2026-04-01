import { useState, useRef } from "react";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";

const project = {
  id: "TRM-001",
  name: "Edificio Palma 340",
  municipality: "Asunción",
  type: "Construcción",
  status: "En preparación",
  score: 60,
  createdAt: "15 Mar 2025",
  lastAnalysis: "31 Mar 2025 — 14:32hs",
};

const documents = [
  { id: 1, name: "Plano arquitectónico", status: "ok" as const, file: "plano_palma340.pdf", note: null, expires: null },
  { id: 2, name: "Memoria descriptiva", status: "ok" as const, file: "memoria.pdf", note: null, expires: null },
  { id: 3, name: "Certificado catastral", status: "ok" as const, file: "catastro.pdf", note: null, expires: null },
  { id: 4, name: "ESSAP", status: "warning" as const, file: "essap.pdf", note: "Vence el 30 Abr 2025 — renovalo antes de presentar", expires: "30 Abr 2025" },
  { id: 5, name: "ANDE", status: "ok" as const, file: "ande.pdf", note: null, expires: null },
  { id: 6, name: "Impuesto inmobiliario", status: "error" as const, file: null, note: "Documento no subido", expires: null },
  { id: 7, name: "Firma profesional en plano", status: "error" as const, file: null, note: "No se detectó firma en el plano subido", expires: null },
  { id: 8, name: "Derechos municipales", status: "pending" as const, file: null, note: null, expires: null },
];

const analysisResult = {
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
};

const analysisHistory = [
  { date: "31 Mar 2025 — 14:32hs", score: 60, resolved: 0, new: 4 },
  { date: "28 Mar 2025 — 09:15hs", score: 40, resolved: 2, new: 2 },
  { date: "20 Mar 2025 — 11:00hs", score: 25, resolved: 0, new: 6 },
];

const statusIcon = {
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

export default function ProjectDocuments() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const semaforo = getSemaforoColor(project.score);

  const okCount = documents.filter(d => d.status === "ok").length;
  const warnCount = documents.filter(d => d.status === "warning").length;
  const errCount = documents.filter(d => d.status === "error").length;
  const pendCount = documents.filter(d => d.status === "pending").length;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(`https://app.smartpermit.com/shared/${project.id}`).catch(() => {});
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  return (
    <AppLayout
      title={project.name}
      breadcrumbs={[
        { label: "Mis Trámites", href: "/seguimiento" },
        { label: project.name },
      ]}
    >
      <div className="max-w-4xl mx-auto pb-32 space-y-6">

        <div className="bg-white border border-[#E5E5E5] rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-start gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <h1 className="text-2xl font-bold text-[#1B2B4B]">{project.name}</h1>
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold border", semaforo.bg, semaforo.text)}>
                  {project.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{project.municipality}</span>
                <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />{project.type}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Creado: {project.createdAt}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Último análisis: {project.lastAnalysis}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-[72px] h-[72px]">
                <svg className="w-[72px] h-[72px] -rotate-90" viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r="30" fill="none" stroke="#e5e7eb" strokeWidth="6" />
                  <circle cx="36" cy="36" r="30" fill="none" strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={`${project.score * 1.884} 188.4`}
                    className={cn(
                      project.score >= 80 ? "stroke-emerald-500" : project.score >= 40 ? "stroke-amber-500" : "stroke-red-500"
                    )} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[#1B2B4B]">{project.score}%</span>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors",
                    isAnalyzing ? "bg-[#2563EB]/70 cursor-not-allowed" : "bg-[#2563EB] hover:bg-[#1d4ed8]"
                  )}
                >
                  {isAnalyzing ? <><Loader2 className="w-4 h-4 animate-spin" />Analizando...</> : <><BrainCircuit className="w-4 h-4" />Analizar proyecto</>}
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 hover:bg-[#2563EB]/5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />Re-analizar
                </button>
              </div>
            </div>
          </div>

          <div className={cn("flex items-center gap-1.5 mt-4 px-3 py-2 rounded-lg text-xs font-semibold w-fit", semaforo.bg, semaforo.text)}>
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
            {documents.map((doc) => (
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
              <span className="text-xs text-slate-400">{project.lastAnalysis}</span>
            </div>
          </div>
          <div className="p-6 space-y-5">
            {analysisResult.critical.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#DC2626] flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />Errores críticos ({analysisResult.critical.length})
                </h3>
                {analysisResult.critical.map((e, i) => (
                  <div key={i} className="text-xs text-[#DC2626] bg-red-50 rounded-lg px-3 py-2.5 flex items-start gap-2">
                    <span className="mt-0.5">❌</span><span>{e}</span>
                  </div>
                ))}
              </div>
            )}

            {analysisResult.warnings.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#D97706] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />Observaciones ({analysisResult.warnings.length})
                </h3>
                {analysisResult.warnings.map((w, i) => (
                  <div key={i} className="text-xs text-[#D97706] bg-amber-50 rounded-lg px-3 py-2.5 flex items-start gap-2">
                    <span className="mt-0.5">⚠️</span><span>{w}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#1B2B4B] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />Recomendaciones ordenadas por prioridad
              </h3>
              {analysisResult.recommendations.map((r, i) => (
                <div key={i} className="flex items-start gap-3 text-xs bg-[#2563EB]/5 border border-[#2563EB]/10 rounded-lg px-3 py-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                  <span className="text-[#1B2B4B] font-medium">{r}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 rounded-lg px-4 py-3">
              <Clock className="w-4 h-4 text-[#2563EB]" />
              Tiempo estimado para subsanar: <strong className="text-[#1B2B4B]">~{analysisResult.estimatedDays} días hábiles</strong>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-2 text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 rounded-lg px-4 py-2.5 hover:bg-[#2563EB]/5 transition-colors"
            >
              <RefreshCw className={cn("w-4 h-4", isAnalyzing && "animate-spin")} />
              {isAnalyzing ? "Analizando..." : "Re-analizar proyecto"}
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
              Historial de análisis ({analysisHistory.length})
            </h2>
            <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", historyOpen && "rotate-180")} />
          </button>
          {historyOpen && (
            <div className="px-6 pb-4 space-y-2">
              {analysisHistory.map((h, i) => {
                const hSem = getSemaforoColor(h.score);
                return (
                  <div key={i} className="flex items-center gap-4 py-3 px-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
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
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#1B2B4B] border border-slate-200 hover:bg-slate-50 transition-colors w-full sm:w-auto justify-center">
            <Download className="w-4 h-4" />Descargar checklist PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#1B2B4B] hover:bg-[#1B2B4B]/90 transition-colors w-full sm:w-auto justify-center">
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
          Link copiado al portapapeles
        </div>
      )}
    </AppLayout>
  );
}
