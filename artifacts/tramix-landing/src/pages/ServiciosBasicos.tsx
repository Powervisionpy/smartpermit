import { useState } from "react";
import { useLocation } from "wouter";
import {
  Zap,
  Droplets,
  ChevronRight,
  ChevronLeft,
  Upload,
  Check,
  FileText,
  Info,
  ArrowRight,
  Sparkles,
  BadgePercent,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import AppLayout from "@/components/AppLayout";

const serviciosBasicos = {
  ande: {
    nombre: "Conexión eléctrica ANDE",
    tiempoEstimado: "48 horas luego del pago",
    costoGestion: 500000,
    documentos: [
      { id: 1, nombre: "Título de propiedad autenticado por escribanía" },
      { id: 2, nombre: "Copia de cédula de identidad del titular" },
      { id: 3, nombre: "Croquis de ubicación del terreno" },
      { id: 4, nombre: "Formulario SAEE completado y firmado por titular" },
      { id: 5, nombre: "Firma de electricista matriculado ANDE" },
    ],
  },
  essap: {
    nombre: "Conexión de agua ESSAP",
    tiempoEstimado: "7 a 10 días hábiles",
    costoGestion: 500000,
    costoConexion: 1155522,
    documentos: [
      { id: 1, nombre: "Título de propiedad o boleta de impuesto inmobiliario autenticada" },
      { id: 2, nombre: "Copia de cédula de identidad del titular autenticada" },
      { id: 3, nombre: "Croquis de ubicación de la propiedad" },
    ],
  },
  descuentoCombinado: 200000,
};

function formatGs(n: number): string {
  return "Gs. " + n.toLocaleString("es-PY");
}

type TipoPropiedad = "residencial" | "comercial" | "industrial";

export default function ServiciosBasicos() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [titular, setTitular] = useState("");
  const [direccion, setDireccion] = useState("");
  const [tipoPropiedad, setTipoPropiedad] = useState<TipoPropiedad | "">("");
  const [selAnde, setSelAnde] = useState(false);
  const [selEssap, setSelEssap] = useState(false);
  const [uploadsAnde, setUploadsAnde] = useState<Record<number, boolean>>({});
  const [uploadsEssap, setUploadsEssap] = useState<Record<number, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  const ambos = selAnde && selEssap;
  const costoTotal = ambos
    ? serviciosBasicos.ande.costoGestion + serviciosBasicos.essap.costoGestion - serviciosBasicos.descuentoCombinado
    : selAnde
    ? serviciosBasicos.ande.costoGestion
    : selEssap
    ? serviciosBasicos.essap.costoGestion
    : 0;

  const canProceedStep1 = titular && direccion && tipoPropiedad && (selAnde || selEssap);
  const canProceedStep2 = true;

  const handleConfirm = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Solicitud enviada correctamente",
        description: "Nos pondremos en contacto para coordinar la retirada de documentos.",
      });
      setTimeout(() => navigate("/seguimiento"), 600);
    }, 1200);
  };

  const tipoLabel = tipoPropiedad === "residencial" ? "Residencial" : tipoPropiedad === "comercial" ? "Comercial" : tipoPropiedad === "industrial" ? "Industrial" : "";

  return (
    <AppLayout title="Servicios básicos">
      <div className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#1B2B4B] tracking-tight">Servicios básicos</h1>
            <p className="text-slate-500 mt-1">Gestioná la conexión de luz y agua para tu propiedad</p>
          </div>

          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors shrink-0",
                  s < step ? "bg-emerald-500 text-white" :
                  s === step ? "bg-[#2563EB] text-white" :
                  "bg-slate-100 text-slate-400"
                )}>
                  {s < step ? <Check className="w-4 h-4" /> : s}
                </div>
                <span className={cn(
                  "text-sm font-medium hidden sm:block",
                  s === step ? "text-[#1B2B4B]" : "text-slate-400"
                )}>
                  {s === 1 ? "Datos" : s === 2 ? "Documentos" : "Resumen"}
                </span>
                {s < 3 && <div className={cn("flex-1 h-px", s < step ? "bg-emerald-300" : "bg-slate-200")} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <h2 className="text-base font-semibold text-[#1B2B4B]">Datos de la propiedad</h2>

                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">
                    Nombre del titular <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    value={titular}
                    onChange={(e) => setTitular(e.target.value)}
                    placeholder="Ej: Carlos Benítez"
                    className="h-11 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-slate-700">
                    Dirección de la propiedad <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Ej: Av. España 1234, Asunción"
                    className="h-11 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-slate-700">
                    Tipo de propiedad <span className="text-red-400">*</span>
                  </Label>
                  <div className="flex gap-3">
                    {([
                      { value: "residencial", label: "Residencial" },
                      { value: "comercial", label: "Comercial" },
                      { value: "industrial", label: "Industrial" },
                    ] as const).map((t) => (
                      <label
                        key={t.value}
                        className={cn(
                          "flex-1 h-11 rounded-xl border text-sm font-medium flex items-center justify-center cursor-pointer transition-all",
                          tipoPropiedad === t.value
                            ? "border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB] ring-1 ring-[#2563EB]/20"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                        )}
                      >
                        <input
                          type="radio"
                          name="tipoPropiedad"
                          value={t.value}
                          checked={tipoPropiedad === t.value}
                          onChange={() => setTipoPropiedad(t.value)}
                          className="sr-only"
                        />
                        {t.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-base font-semibold text-[#1B2B4B]">
                  ¿Qué servicios necesitás gestionar? <span className="text-red-400">*</span>
                </h2>

                <label
                  className={cn(
                    "block rounded-xl border p-5 cursor-pointer transition-all",
                    selAnde
                      ? "border-[#2563EB] bg-[#2563EB]/[0.03] ring-1 ring-[#2563EB]/20"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="checkbox"
                      checked={selAnde}
                      onChange={() => setSelAnde(!selAnde)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span className="font-semibold text-[#1B2B4B]">Conexión eléctrica — ANDE</span>
                      </div>
                      <p className="text-sm text-slate-500">Instalación de medidor nuevo · Tiempo estimado: 48hs</p>
                      <p className="text-sm font-medium text-[#1B2B4B] mt-1.5">
                        Costo gestión SmartPermit: {formatGs(serviciosBasicos.ande.costoGestion)}
                      </p>
                    </div>
                  </div>
                </label>

                <label
                  className={cn(
                    "block rounded-xl border p-5 cursor-pointer transition-all",
                    selEssap
                      ? "border-[#2563EB] bg-[#2563EB]/[0.03] ring-1 ring-[#2563EB]/20"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="checkbox"
                      checked={selEssap}
                      onChange={() => setSelEssap(!selEssap)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span className="font-semibold text-[#1B2B4B]">Conexión de agua — ESSAP</span>
                      </div>
                      <p className="text-sm text-slate-500">Conexión domiciliaria ¾" · Tiempo estimado: 7-10 días hábiles</p>
                      <p className="text-sm font-medium text-[#1B2B4B] mt-1.5">
                        Costo gestión SmartPermit: {formatGs(serviciosBasicos.essap.costoGestion)}
                      </p>
                    </div>
                  </div>
                </label>

                {ambos && (
                  <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                    <BadgePercent className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-800">
                        Ambos servicios: {formatGs(costoTotal)}
                      </p>
                      <p className="text-xs text-emerald-600 mt-0.5">
                        Ahorrás {formatGs(serviciosBasicos.descuentoCombinado)} con el descuento combinado
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="h-11 px-6 bg-[#2563EB] hover:bg-[#1d4ed8] rounded-xl"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {selAnde && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Zap className="w-5 h-5 text-amber-500" />
                    <h2 className="text-base font-semibold text-[#1B2B4B]">Documentos para ANDE</h2>
                  </div>
                  <div className="space-y-3">
                    {serviciosBasicos.ande.documentos.map((doc) => (
                      <div
                        key={`ande-${doc.id}`}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-4 transition-colors",
                          uploadsAnde[doc.id]
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-slate-200"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                          uploadsAnde[doc.id]
                            ? "bg-emerald-100"
                            : "bg-slate-100"
                        )}>
                          {uploadsAnde[doc.id] ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <FileText className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <span className={cn(
                          "flex-1 text-sm",
                          uploadsAnde[doc.id] ? "text-emerald-800 font-medium" : "text-slate-700"
                        )}>
                          {doc.nombre}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className={cn(
                            "h-8 text-xs rounded-lg shrink-0",
                            uploadsAnde[doc.id]
                              ? "text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                              : "text-[#2563EB] border-[#2563EB]/20 hover:bg-[#2563EB]/5"
                          )}
                          onClick={() =>
                            setUploadsAnde((prev) => ({ ...prev, [doc.id]: !prev[doc.id] }))
                          }
                        >
                          {uploadsAnde[doc.id] ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Subido
                            </>
                          ) : (
                            <>
                              <Upload className="w-3 h-3 mr-1" />
                              Subir
                            </>
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selEssap && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    <h2 className="text-base font-semibold text-[#1B2B4B]">Documentos para ESSAP</h2>
                  </div>
                  <div className="space-y-3">
                    {serviciosBasicos.essap.documentos.map((doc) => (
                      <div
                        key={`essap-${doc.id}`}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-4 transition-colors",
                          uploadsEssap[doc.id]
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-slate-200"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                          uploadsEssap[doc.id]
                            ? "bg-emerald-100"
                            : "bg-slate-100"
                        )}>
                          {uploadsEssap[doc.id] ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <FileText className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <span className={cn(
                          "flex-1 text-sm",
                          uploadsEssap[doc.id] ? "text-emerald-800 font-medium" : "text-slate-700"
                        )}>
                          {doc.nombre}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className={cn(
                            "h-8 text-xs rounded-lg shrink-0",
                            uploadsEssap[doc.id]
                              ? "text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                              : "text-[#2563EB] border-[#2563EB]/20 hover:bg-[#2563EB]/5"
                          )}
                          onClick={() =>
                            setUploadsEssap((prev) => ({ ...prev, [doc.id]: !prev[doc.id] }))
                          }
                        >
                          {uploadsEssap[doc.id] ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Subido
                            </>
                          ) : (
                            <>
                              <Upload className="w-3 h-3 mr-1" />
                              Subir
                            </>
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
                <Info className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-500 leading-relaxed">
                  <span className="font-medium text-slate-600">Nota:</span> ANDE y ESSAP no requieren permiso municipal previo.
                  Podés gestionar estos servicios en paralelo a tu trámite de construcción o de forma independiente.
                </p>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="h-11 px-6 rounded-xl"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Anterior
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="h-11 px-6 bg-[#2563EB] hover:bg-[#1d4ed8] rounded-xl"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <h2 className="text-base font-semibold text-[#1B2B4B]">Resumen de tu solicitud</h2>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Titular</p>
                    <p className="text-sm font-medium text-[#1B2B4B]">{titular}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Dirección</p>
                    <p className="text-sm font-medium text-[#1B2B4B]">{direccion}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Tipo</p>
                    <p className="text-sm font-medium text-[#1B2B4B]">{tipoLabel}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-sm font-semibold text-[#1B2B4B]">Servicios solicitados</h3>

                <div className="space-y-2">
                  {selAnde && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span className="text-sm text-slate-700">Conexión eléctrica ANDE</span>
                      </div>
                      <span className="text-sm font-medium text-[#1B2B4B]">
                        {formatGs(serviciosBasicos.ande.costoGestion)}
                      </span>
                    </div>
                  )}
                  {selEssap && (
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-slate-700">Conexión de agua ESSAP</span>
                      </div>
                      <span className="text-sm font-medium text-[#1B2B4B]">
                        {formatGs(serviciosBasicos.essap.costoGestion)}
                      </span>
                    </div>
                  )}
                  {ambos && (
                    <div className="flex items-center justify-between py-2 text-emerald-600">
                      <span className="text-sm">Descuento combinado</span>
                      <span className="text-sm font-medium">-{formatGs(serviciosBasicos.descuentoCombinado)}</span>
                    </div>
                  )}
                  <div className="border-t border-slate-200 pt-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#1B2B4B]">Total gestión SmartPermit</span>
                    <span className="text-lg font-bold text-[#2563EB]">{formatGs(costoTotal)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-sm font-semibold text-[#1B2B4B]">Costos adicionales a pagar directamente al organismo</h3>
                <div className="space-y-2 text-sm">
                  {selAnde && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">ANDE</span>
                      <span className="text-slate-500">Variable según frente y categoría</span>
                    </div>
                  )}
                  {selEssap && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">ESSAP conexión ¾"</span>
                      <span className="text-slate-700 font-medium">{formatGs(serviciosBasicos.essap.costoConexion)}</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  Estos costos se abonan directamente a ANDE y ESSAP al momento de la instalación, no a SmartPermit.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="text-sm font-semibold text-[#1B2B4B] mb-3">Tiempo estimado</h3>
                <div className="space-y-2 text-sm">
                  {selAnde && (
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span className="text-slate-600">ANDE: 48 horas luego del pago al organismo</span>
                    </div>
                  )}
                  {selEssap && (
                    <div className="flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-slate-600">ESSAP: 7 a 10 días hábiles</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="h-11 px-6 rounded-xl"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Anterior
                </Button>
                <Button
                  onClick={handleConfirm}
                  disabled={submitting}
                  className="h-11 px-8 bg-[#2563EB] hover:bg-[#1d4ed8] rounded-xl"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Confirmar solicitud
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
