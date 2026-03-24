import {
  AlertTriangle,
  CheckCircle2,
  BrainCircuit,
  FileText,
  ShieldAlert,
  Users,
  FileCheck,
  Eye,
  UserCheck,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";

type AiBadge = "auto" | "manual" | "critical" | "optional";

interface DocItem {
  name: string;
  detail: string;
  ai: AiBadge;
}

interface DocGroup {
  title: string;
  docs: DocItem[];
}

const docGroups: DocGroup[] = [
  {
    title: "Tipo 1 — Construcción nueva (todos los casos)",
    docs: [
      { name: "Declaración Jurada SATI", detail: "Formulario electrónico completado en el portal web municipal. La IA lo pre-llena.", ai: "auto" },
      { name: "Título de propiedad / escritura", detail: "PDF. La IA extrae nombre del propietario, superficie del terreno, número de padrón y verifica consistencia con lo declarado.", ai: "auto" },
      { name: "Planos de arquitectura", detail: "PDF digital firmado por arquitecto matriculado. La IA analiza retiros, alturas, FOS/FOT, zonificación y código de colores (rojo=nuevo).", ai: "auto" },
      { name: "Memoria descriptiva del proyecto", detail: "PDF. La IA puede generarla automáticamente desde los datos del proyecto si el usuario no la tiene.", ai: "auto" },
      { name: "Constancia de pago IBI al día", detail: "PDF de municipalidad. La IA verifica que la fecha esté vigente y que el padrón coincida con la escritura.", ai: "auto" },
      { name: "Certificado de no adeudo ESSAP", detail: "PDF de ESSAP. La IA verifica fecha de emisión (máximo 30 días de vigencia).", ai: "auto" },
      { name: "Matrícula del arquitecto responsable", detail: "PDF del CAP. La IA verifica que esté vigente y que el número coincida con el firmante de los planos.", ai: "auto" },
      { name: "Registro municipal del profesional", detail: "El arquitecto debe estar registrado en la Municipalidad de Asunción. La IA verifica el número de registro.", ai: "manual" },
    ],
  },
  {
    title: "Tipo 1 — Construcción nueva (si superficie > 300m² o uso no residencial)",
    docs: [
      { name: "Planos de PCI (Prevención Contra Incendios)", detail: "Requerido según Ord. 468/14. Firmado por arquitecto o ingeniero. La IA detecta si el proyecto activa este requisito.", ai: "critical" },
      { name: "Planos de instalaciones sanitarias (SENASA)", detail: "Aprobación de SENASA requerida para disposición de efluentes. La IA alerta si aplica.", ai: "critical" },
      { name: "Estudio de impacto de tráfico", detail: "Requerido en franjas mixtas y área central (Ord. 146/00). La IA detecta la zonificación y alerta si aplica.", ai: "auto" },
      { name: "Certificado de bien cultural / patrimonio", detail: "Si el inmueble está en zona de patrimonio histórico (Ord. 28/96). La IA cruza la dirección con el mapa patrimonial.", ai: "auto" },
    ],
  },
  {
    title: "Tipo 2 — Ampliación o refacción",
    docs: [
      { name: "Planos de lo existente (as-built)", detail: "En negro según código de colores municipal. La IA verifica el color correcto y la escala.", ai: "auto" },
      { name: "Planos de la ampliación", detail: "En rojo lo nuevo, negro lo existente. La IA valida la convención de colores y los retiros.", ai: "auto" },
      { name: "Título de propiedad vigente", detail: "Igual que construcción nueva.", ai: "auto" },
      { name: "Permiso original aprobado (si existe)", detail: "PDF del permiso anterior. La IA lo cruza con los planos as-built para detectar inconsistencias.", ai: "auto" },
    ],
  },
  {
    title: "Tipo 3 — Habilitación comercial",
    docs: [
      { name: "Informe de uso de suelo", detail: "Solicitado en Unidad de Ordenamiento Urbano (piso 9). La IA verifica si el uso comercial es compatible con la zona.", ai: "auto" },
      { name: "CI del titular (copia autenticada)", detail: "Fotocopia autenticada en Secretaría General. La IA verifica que el nombre coincida con la declaración jurada.", ai: "manual" },
      { name: "Planos del local (arquitectura + PCI)", detail: "Para emitir patente comercial se requieren planos del inmueble + sistema PCI (Ord. 10-1). La IA analiza ambos.", ai: "auto" },
      { name: "Contrato de alquiler o escritura del local", detail: "Acredita el derecho de uso del inmueble. La IA extrae dirección y la cruza con la solicitud.", ai: "auto" },
      { name: "RUC de la empresa", detail: "PDF de SET. La IA verifica que el RUC esté activo y que la actividad económica sea compatible con el rubro habilitado.", ai: "auto" },
    ],
  },
];

const diagSteps = [
  {
    title: "El usuario sube los documentos al portal",
    desc: "Arrastra o sube PDF, imágenes o Word. El sistema acepta cualquier formato y convierte internamente a texto extraíble.",
    ai: "IA: OCR automático en documentos escaneados. Extracción de datos estructurados: nombre, padrón, matrícula, fecha, superficie.",
  },
  {
    title: "La IA cruza los datos entre documentos",
    desc: "Verifica consistencia entre escritura, planos y declaración jurada. Detecta si el nombre del propietario en la escritura coincide con el de la declaración.",
    ai: 'IA: "El padrón 12.543-A de la escritura no coincide con el padrón 12.534-A de la declaración jurada. Verificar antes de continuar."',
  },
  {
    title: "Valida contra el código de edificación municipal",
    desc: "Analiza los planos contra las ordenanzas de Asunción: retiros obligatorios, altura máxima por zona, FOS/FOT, código de colores (rojo=nuevo, negro=existente, amarillo=demolición).",
    ai: 'IA: "El retiro lateral declarado es 1.5m pero la zonificación R2 de esta dirección requiere mínimo 2m. Esto causará rechazo."',
  },
  {
    title: "Detecta requisitos adicionales según el proyecto",
    desc: "Si la superficie supera 300m² activa PCI obligatorio. Si la dirección está en zona patrimonial activa el certificado de bien cultural. Si es uso comercial activa el informe de uso de suelo.",
    ai: 'IA: "Tu proyecto de 420m² activa 2 requisitos adicionales: Planos de PCI (Ord. 468/14) y Estudio de Impacto de Tráfico (Ord. 146/00). Tiempo extra estimado: 15 días."',
  },
  {
    title: "Verifica vigencias y fechas",
    desc: "Certificado ESSAP válido por 30 días. Matrícula del CAP anual. IBI al día. Cualquier documento vencido se marca como crítico.",
    ai: 'IA: "El certificado de ESSAP fue emitido hace 35 días. Está vencido — necesitás solicitarlo nuevamente antes de presentar."',
  },
  {
    title: "Genera el diagnóstico final",
    desc: "Semáforo por documento: verde (ok), amarillo (revisar), rojo (falta o error). Puntaje de completitud del expediente. Estimación de probabilidad de aprobación en primera presentación.",
    ai: 'IA: "Tu expediente está 87% completo. 1 error crítico (ESSAP vencido), 2 observaciones menores. Si resolvés el ESSAP hoy, podés presentar mañana con 91% de probabilidad de aprobación en primera instancia."',
  },
  {
    title: "La IA aprende del resultado",
    desc: "Cuando el expediente vuelve aprobado o rechazado, el sistema registra el resultado. Si hay observación municipal, actualiza la base de conocimiento para ese municipio y tipo de proyecto.",
    ai: 'IA: "En los últimos 30 días, el Dpto. de Obras de Asunción rechazó 3 expedientes por PCI insuficiente en locales de más de 200m². Revisamos tus planos de PCI con criterio más estricto."',
  },
];

const uploadFiles = [
  { name: "escritura_terreno.pdf", type: "pdf" as const, status: "ok" as const },
  { name: "planos_arquitectura_v3.pdf", type: "pdf" as const, status: "ok" as const },
  { name: "certificado_essap.pdf", type: "pdf" as const, status: "error" as const },
  { name: "matricula_cap_arq_perez.pdf", type: "doc" as const, status: "ok" as const },
  { name: "planos_pci.pdf", type: "pdf" as const, status: "pending" as const },
];

const diagItems = [
  { icon: "ok" as const, text: "Escritura: padrón 15.234-B coincide en todos los documentos" },
  { icon: "ok" as const, text: "Matrícula CAP Arq. Pérez — vigente hasta dic 2025" },
  { icon: "ok" as const, text: "Planos: código de colores correcto, retiros cumplen zona R3" },
  { icon: "warn" as const, text: "Planos de arquitectura: escala 1:100 — municipalidad prefiere 1:50 para proyectos >300m². No es rechazo automático pero puede generar observación." },
  { icon: "err" as const, text: "Certificado ESSAP vencido — emitido hace 35 días, vigencia 30 días. Solicitarlo nuevamente en essap.gov.py. Tiempo: 3 días hábiles." },
  { icon: "err" as const, text: "Planos PCI faltantes — requeridos por Ord. 468/14 para proyectos >300m². Sin este documento el expediente no puede presentarse." },
];

function AiBadgeLabel({ type }: { type: AiBadge }) {
  const styles = {
    auto: "bg-emerald-50 text-emerald-700 border-emerald-200",
    manual: "bg-amber-50 text-amber-700 border-amber-200",
    critical: "bg-red-50 text-red-700 border-red-200",
    optional: "bg-slate-100 text-slate-600 border-slate-200",
  };
  const labels = { auto: "Auto", manual: "Manual", critical: "Crítico", optional: "Opcional" };
  return <span className={cn("inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border", styles[type])}>{labels[type]}</span>;
}

export default function ChecklistIA() {
  return (
    <AppLayout title="Checklist IA">
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-[#1B2B4B]">Centro de Diagnóstico IA</h1>
            <p className="text-slate-500 mt-1">Documentos reales verificados de la Municipalidad de Asunción — SATI 2025</p>
          </div>

          <Tabs defaultValue="docs" className="w-full">
            <TabsList className="bg-slate-100 p-1 h-auto flex-wrap gap-1">
              <TabsTrigger value="docs" className="data-[state=active]:bg-white data-[state=active]:text-[#2563EB] data-[state=active]:shadow-sm text-xs sm:text-sm px-3 py-2">
                <FileCheck className="w-4 h-4 mr-1.5" />
                Documentos por tipo
              </TabsTrigger>
              <TabsTrigger value="flujo" className="data-[state=active]:bg-white data-[state=active]:text-[#2563EB] data-[state=active]:shadow-sm text-xs sm:text-sm px-3 py-2">
                <BrainCircuit className="w-4 h-4 mr-1.5" />
                Flujo de diagnóstico IA
              </TabsTrigger>
              <TabsTrigger value="mockup" className="data-[state=active]:bg-white data-[state=active]:text-[#2563EB] data-[state=active]:shadow-sm text-xs sm:text-sm px-3 py-2">
                <Eye className="w-4 h-4 mr-1.5" />
                Qué ve el usuario
              </TabsTrigger>
              <TabsTrigger value="multiuser" className="data-[state=active]:bg-white data-[state=active]:text-[#2563EB] data-[state=active]:shadow-sm text-xs sm:text-sm px-3 py-2">
                <Users className="w-4 h-4 mr-1.5" />
                Multi-usuario y IA
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: Documentos por tipo */}
            <TabsContent value="docs" className="mt-6 space-y-6">
              {docGroups.map((group, gi) => (
                <Card key={gi} className="border-[#E5E7EB] shadow-sm overflow-hidden">
                  <CardHeader className="bg-slate-50 border-b border-slate-100 py-3 px-5">
                    <CardTitle className="text-sm font-semibold text-[#1B2B4B] uppercase tracking-wide">{group.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="hidden sm:grid grid-cols-[2fr_2fr_80px] gap-4 px-5 py-2.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      <span>Documento</span>
                      <span>Detalle / quién lo emite</span>
                      <span className="text-center">Análisis IA</span>
                    </div>
                    {group.docs.map((doc, di) => (
                      <div key={di} className={cn("grid grid-cols-1 sm:grid-cols-[2fr_2fr_80px] gap-2 sm:gap-4 px-5 py-3 items-start", di < group.docs.length - 1 && "border-b border-slate-50")}>
                        <div className="font-medium text-sm text-[#1B2B4B]">{doc.name}</div>
                        <div className="text-xs text-slate-500 leading-relaxed">{doc.detail}</div>
                        <div className="sm:text-center">
                          <AiBadgeLabel type={doc.ai} />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}

              <Card className="border-[#2563EB]/30 bg-[#2563EB]/5 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="text-sm font-semibold text-[#2563EB] mb-3 flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4" />
                    Leyenda del análisis IA
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm py-1.5 border-b border-[#2563EB]/10">
                      <span className="text-slate-600">Auto — la IA lee, extrae datos y valida automáticamente</span>
                      <span className="font-medium text-emerald-600 text-xs">Sin intervención del usuario</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1.5 border-b border-[#2563EB]/10">
                      <span className="text-slate-600">Manual — el usuario confirma o completa un dato</span>
                      <span className="font-medium text-slate-700 text-xs">Requiere 1 click</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1.5">
                      <span className="text-slate-600">Crítico — si falta este documento el expediente se rechaza siempre</span>
                      <span className="font-medium text-red-600 text-xs">Bloquea el envío</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 2: Flujo de diagnóstico IA */}
            <TabsContent value="flujo" className="mt-6">
              <p className="text-sm text-slate-500 mb-6">Lo que pasa internamente cuando el usuario sube sus documentos:</p>
              <div className="space-y-4">
                {diagSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-[#E5E7EB] shadow-sm">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-[#1B2B4B] mb-1">{step.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-2">{step.desc}</p>
                      <div className="bg-[#2563EB]/5 border border-[#2563EB]/20 rounded-lg px-3 py-2.5 text-xs text-[#2563EB] leading-relaxed flex items-start gap-2">
                        <BrainCircuit className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{step.ai}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* TAB 3: Qué ve el usuario */}
            <TabsContent value="mockup" className="mt-6 space-y-6">
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader className="border-b border-slate-100 py-3 px-5 bg-slate-50">
                  <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Paso 1 — Subir documentos</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                  {uploadFiles.map((file, i) => (
                    <div key={i} className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                      <div className={cn(
                        "w-8 h-8 rounded-md flex items-center justify-center text-sm shrink-0",
                        file.type === "pdf" && "bg-red-50 text-red-500",
                        file.type === "doc" && "bg-blue-50 text-blue-500",
                      )}>
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="flex-1 text-sm font-medium text-[#1B2B4B] truncate">{file.name}</span>
                      <span className={cn(
                        "text-[10px] font-medium px-2.5 py-1 rounded-full",
                        file.status === "ok" && "bg-emerald-50 text-emerald-700",
                        file.status === "error" && "bg-red-50 text-red-700",
                        file.status === "pending" && "bg-amber-50 text-amber-700",
                      )}>
                        {file.status === "ok" ? "Analizado" : file.status === "error" ? "Vencido" : "Falta subir"}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader className="border-b border-slate-100 py-3 px-5 bg-slate-50">
                  <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Diagnóstico IA — Expediente Torre Residencial 420m²</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-1">
                  {diagItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 py-2.5 border-b border-slate-50 last:border-0">
                      <span className="shrink-0 mt-0.5">
                        {item.icon === "ok" && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                        {item.icon === "warn" && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                        {item.icon === "err" && <ShieldAlert className="w-4 h-4 text-red-500" />}
                      </span>
                      <span className={cn(
                        "text-xs leading-relaxed",
                        item.icon === "ok" && "text-slate-600",
                        item.icon === "warn" && "text-amber-700",
                        item.icon === "err" && "text-red-700",
                      )}>
                        {item.text}
                      </span>
                    </div>
                  ))}
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800 font-medium">
                    Completitud: 71% — 2 errores críticos pendientes. Resolvelos para habilitar el envío.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 4: Multi-usuario y IA que aprende */}
            <TabsContent value="multiuser" className="mt-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Multi-usuario — cómo funciona para un equipo</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Card className="border-[#2563EB]/30 shadow-sm">
                    <CardContent className="p-5">
                      <h4 className="text-sm font-semibold text-[#1B2B4B] mb-3 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-[#2563EB]" />
                        Rol: Admin / Dueño del estudio
                      </h4>
                      <div className="space-y-2">
                        {[
                          "Ve todos los proyectos del estudio",
                          "Asigna proyectos a arquitectos del equipo",
                          "Aprueba expedientes antes de enviar",
                          "Ve métricas del estudio",
                          "Gestiona facturación",
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 last:border-0">
                            <span className="text-slate-600">{item}</span>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-[#E5E7EB] shadow-sm">
                    <CardContent className="p-5">
                      <h4 className="text-sm font-semibold text-[#1B2B4B] mb-3 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-slate-500" />
                        Rol: Arquitecto del equipo
                      </h4>
                      <div className="space-y-2">
                        {[
                          { text: "Ve solo sus proyectos asignados", ok: true },
                          { text: "Sube documentos y gestiona trámites", ok: true },
                          { text: "Recibe alertas de sus proyectos", ok: true },
                          { text: "No ve proyectos de otros", ok: false },
                          { text: "No puede facturar", ok: false },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 last:border-0">
                            <span className="text-slate-600">{item.text}</span>
                            {item.ok ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            ) : (
                              <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-[#E5E7EB] shadow-sm mb-6">
                  <CardContent className="p-5">
                    <h4 className="text-sm font-semibold text-[#1B2B4B] mb-3">Dashboard centralizado — qué ve el Admin</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs py-2 border-b border-slate-50">
                        <span className="text-slate-600">Proyectos activos simultáneos</span>
                        <span className="font-medium text-[#2563EB] text-right">Vista kanban: En preparación / Presentado / En revisión / Aprobado</span>
                      </div>
                      <div className="flex items-center justify-between text-xs py-2 border-b border-slate-50">
                        <span className="text-slate-600">Alertas críticas del equipo</span>
                        <span className="font-medium text-red-600 text-right">Rojo: documentos vencidos o rechazos</span>
                      </div>
                      <div className="flex items-center justify-between text-xs py-2 border-b border-slate-50">
                        <span className="text-slate-600">Performance del estudio</span>
                        <span className="font-medium text-slate-700 text-right">% aprobación primera presentación, tiempo promedio</span>
                      </div>
                      <div className="flex items-center justify-between text-xs py-2">
                        <span className="text-slate-600">Vencimientos próximos</span>
                        <span className="font-medium text-slate-700 text-right">Matrículas CAP, certificados ESSAP, IBI</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">IA que aprende — cómo se implementa</h3>
                <Card className="border-emerald-200 bg-emerald-50/50 shadow-sm mb-4">
                  <CardContent className="p-5 space-y-2">
                    {[
                      { label: "Después de cada aprobación", value: "Registra: municipio, tipo, documentos, tiempo, resultado", color: "text-emerald-600" },
                      { label: "Después de cada rechazo", value: "Registra la observación municipal y actualiza la base", color: "text-red-600" },
                      { label: "Patrones detectados", value: '"Este municipio suele rechazar PCI con escala menor a 1:50"', color: "text-[#2563EB]" },
                      { label: "Mejora el diagnóstico", value: "Cada trámite procesado mejora la precisión del análisis", color: "text-emerald-600" },
                      { label: "Actualización de requisitos", value: "Si 3+ usuarios reportan un cambio en un municipio → se actualiza la base", color: "text-slate-700" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-xs py-2 border-b border-emerald-100 last:border-0">
                        <span className="text-slate-600">{item.label}</span>
                        <span className={cn("font-medium text-right max-w-[60%]", item.color)}>{item.value}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="border-amber-200 bg-amber-50/50 shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-xs text-slate-700 leading-relaxed">
                      El aprendizaje no requiere ML complejo en el MVP. En v1 es suficiente con un sistema de feedback estructurado: cuando el usuario carga el resultado del trámite, la IA actualiza sus reglas de validación para ese municipio y tipo de permiso. El ML real viene en v2 cuando tenés 500+ trámites procesados.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
}
