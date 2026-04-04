import { useLocation, Link } from "wouter";
import {
  Home,
  PlusCircle,
  Folder,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Building,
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

const navItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: PlusCircle, label: "Nuevo Permiso", href: "/nuevo-permiso" },
  { icon: Folder, label: "Mis Trámites", href: "/seguimiento" },
];

const municipios = [
  { label: "Asunción", badge: "3" },
  { label: "Luque", badge: "1" },
  { label: "San Lorenzo", badge: "1" },
];

const regulatoryStatus = [
  { label: "Asunción", status: "green", text: "actualizada hoy" },
  { label: "Luque", status: "green", text: "actualizada hace 3 días" },
  { label: "San Lorenzo", status: "yellow", text: "actualizada hace 8 días" },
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

  return (
    <div className="flex min-h-screen w-full bg-[#F8F9FA] font-sans text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-[#E5E7EB] bg-white">
        <div className="flex h-20 items-center justify-center px-6 border-b border-[#E5E7EB]">
          <Link href="/dashboard" className="flex items-center justify-center">
            <img src={`${import.meta.env.BASE_URL}smartpermit-logo.png`} alt="Smartpermit" className="h-14" />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4">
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

          <div className="mt-8">
            <h4 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Municipios Frecuentes
            </h4>
            <nav className="flex flex-col gap-1">
              {municipios.map((m) => (
                <a
                  key={m.label}
                  href="#"
                  className="flex items-center justify-between rounded-md px-3 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#1B2B4B]"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    <span>{m.label}</span>
                  </div>
                  <span className="text-xs text-slate-400">{m.badge}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-6">
            <h4 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Base Regulatoria
            </h4>
            <nav className="flex flex-col gap-1">
              {regulatoryStatus.map((r) => (
                <div
                  key={r.label}
                  className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-slate-500"
                >
                  <div className={cn(
                    "h-2 w-2 rounded-full shrink-0",
                    r.status === "green" ? "bg-emerald-500" : "bg-amber-400"
                  )} />
                  <span className="text-slate-600 font-medium">{r.label}</span>
                  <span className="text-slate-400 ml-auto text-[11px]">{r.text}</span>
                </div>
              ))}
            </nav>
          </div>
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
            <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-bold text-white ring-2 ring-white">
                3
              </span>
            </button>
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
                  <Link href="/">Cerrar sesión</Link>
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
