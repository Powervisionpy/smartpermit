import { useState, useRef, useEffect } from "react";
import { useLocation, Link } from "wouter";
import {
  Home,
  PlusCircle,
  Zap,
  Folder,
  Settings,
  Bell,
  Search,
  ChevronRight,
  AlertTriangle,
  Info,
  Clock,
  Check,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface AlertItem {
  id: string;
  icon: "warning" | "info" | "clock";
  title: string;
  description: string;
  time: string;
}

const initialAlerts: AlertItem[] = [
  {
    id: "1",
    icon: "warning",
    title: "Vence pronto: ESSAP en Local Comercial Luque",
    description: "Vence el 30 Mar 2025 — renovalo antes de presentar",
    time: "hace 2 horas",
  },
  {
    id: "2",
    icon: "info",
    title: "Municipalidad de Luque actualizó formulario A-12",
    description: "Revisá tus proyectos activos en ese municipio",
    time: "hace 1 día",
  },
  {
    id: "3",
    icon: "clock",
    title: "Edificio Palma 340 lleva 35 días presentado",
    description: "¿Hubo novedades? Actualizá el estado",
    time: "hace 3 días",
  },
];

const alertIconMap = {
  warning: AlertTriangle,
  info: Info,
  clock: Clock,
};

const alertColorMap = {
  warning: "text-amber-500 bg-amber-50",
  info: "text-blue-500 bg-blue-50",
  clock: "text-slate-500 bg-slate-100",
};

const navItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: PlusCircle, label: "Nuevo Permiso", href: "/nuevo-permiso" },
  { icon: Zap, label: "Servicios básicos", href: "/servicios-basicos" },
  { icon: Folder, label: "Mis Trámites", href: "/seguimiento" },
];


function NavItem({
  icon: Icon,
  label,
  href,
  active,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-[#2563EB]/10 text-[#2563EB]"
          : "text-slate-600 hover:bg-slate-100 hover:text-[#1B2B4B]"
      )}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}

export default function AppLayout({
  children,
  title,
  breadcrumbs,
}: {
  children: React.ReactNode;
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  const [location] = useLocation();
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [dismissing, setDismissing] = useState<string | null>(null);
  const [showAlerts, setShowAlerts] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: Event) {
      if (alertRef.current && !alertRef.current.contains(e.target as Node)) {
        setShowAlerts(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dismissAlert = (id: string) => {
    setDismissing(id);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
      setDismissing(null);
    }, 300);
  };

  return (
    <div className="flex min-h-screen w-full bg-[#F8F9FA] font-sans text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-[#E5E7EB] bg-white">
        <div className="flex h-20 items-center justify-center px-6 border-b border-[#E5E7EB]">
          <Link href="/dashboard" className="flex items-center justify-center">
            <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-14" />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavItem
                key={item.href}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={location === item.href}
              />
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#E5E7EB] p-4">
          <nav className="mb-4 flex flex-col gap-1">
            <Link
              href="/configuracion"
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                location === "/configuracion"
                  ? "bg-[#2563EB]/10 text-[#2563EB]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#1B2B4B]"
              )}
            >
              <Settings size={18} />
              Configuración
            </Link>
          </nav>
          <div className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-slate-50 transition-colors cursor-pointer">
            <Avatar className="h-9 w-9 border border-slate-200">
              <AvatarFallback className="bg-[#1B2B4B] text-white text-xs">
                MG
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-medium text-[#1B2B4B]">
                Arq. María González
              </span>
              <span className="truncate text-xs text-slate-500">
                Premium Plan
              </span>
            </div>
          </div>
        </div>
      </aside>

      <main className="ml-64 flex flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#E5E7EB] bg-white px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            {breadcrumbs ? (
              breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="h-4 w-4" />}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#1B2B4B] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-[#1B2B4B]">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))
            ) : (
              <>
                <Home className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
                <span className="font-medium text-[#1B2B4B]">{title}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-5">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Buscar trámites, proyectos..."
                className="h-9 w-64 rounded-full bg-[#F8F9FA] pl-9 border-slate-200 text-sm focus-visible:ring-[#2563EB]"
              />
            </div>
            <div className="relative" ref={alertRef}>
              <button
                onClick={() => setShowAlerts((v) => !v)}
                className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors"
              >
                <Bell className="h-5 w-5" />
                {alerts.length > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-bold text-white ring-2 ring-white">
                    {alerts.length}
                  </span>
                )}
              </button>

              {showAlerts && (
                <div className="absolute right-0 top-12 z-50 w-96 rounded-xl border border-slate-200 bg-white shadow-xl">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <h3 className="text-sm font-semibold text-[#1B2B4B]">Alertas recientes</h3>
                    <span className="text-xs text-slate-400">{alerts.length}</span>
                  </div>

                  {alerts.length === 0 ? (
                    <div className="px-4 py-8 text-center">
                      <Check className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">No tenés alertas pendientes</p>
                    </div>
                  ) : (
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {alerts.map((alert) => {
                        const IconComp = alertIconMap[alert.icon];
                        const colorClasses = alertColorMap[alert.icon];
                        const isDismissing = dismissing === alert.id;
                        return (
                          <div
                            key={alert.id}
                            className={cn(
                              "px-4 py-3 transition-all duration-300",
                              isDismissing ? "opacity-0 max-h-0 py-0 overflow-hidden" : "opacity-100 max-h-40"
                            )}
                          >
                            <div className="flex gap-3">
                              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5", colorClasses)}>
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#1B2B4B] leading-snug">{alert.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{alert.description}</p>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-[11px] text-slate-400">{alert.time}</span>
                                  <button
                                    type="button"
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      dismissAlert(alert.id);
                                    }}
                                    className="flex items-center gap-1 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] px-3 py-1.5 rounded-md transition-colors cursor-pointer select-none"
                                  >
                                    <Check className="w-3 h-3" />
                                    Entendido
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center outline-none">
                  <Avatar className="h-8 w-8 border border-slate-200 cursor-pointer">
                    <AvatarFallback className="bg-[#1B2B4B] text-white text-xs">
                      MG
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Perfil</DropdownMenuItem>
                <DropdownMenuItem>Configuración</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href="/login">Cerrar sesión</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex-1">{children}</div>
      </main>
    </div>
  );
}
