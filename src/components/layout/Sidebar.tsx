import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Building2,
  Users,
  FileText,
  GraduationCap,
  Truck,
  Settings,
  Wrench,
  Calendar,
  FileSignature,
  DollarSign,
  BarChart3,
  LayoutDashboard,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Grip,
  Bell,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useModules } from "../../contexts/ModuleContext";
import { useBranding } from "../../contexts/BrandingContext";
import { ModuleKey } from "../../types";

type NavigationItem = {
  name: string;
  href: string;
  icon: any;
  moduleKey: ModuleKey;
};

const navigationList: NavigationItem[] = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    moduleKey: "dashboard",
  },
  {
    name: "Central de Alertas",
    href: "/alertas",
    icon: Bell,
    moduleKey: "dashboard",
  },
  {
    name: "Clientes",
    href: "/clientes",
    icon: Building2,
    moduleKey: "clientes",
  },
  { name: "Obras", href: "/obras", icon: Building2, moduleKey: "obras" },
  {
    name: "Funcionários",
    href: "/funcionarios",
    icon: Users,
    moduleKey: "funcionarios",
  },
  { name: "SST", href: "/sst", icon: ShieldCheck, moduleKey: "sst" },
  {
    name: "Documentos",
    href: "/documentos",
    icon: FileText,
    moduleKey: "documentos",
  },
  {
    name: "Treinamentos",
    href: "/treinamentos",
    icon: GraduationCap,
    moduleKey: "treinamentos",
  },
  { name: "Frota", href: "/frota", icon: Truck, moduleKey: "frota" },
  {
    name: "Manutenção",
    href: "/manutencao",
    icon: Wrench,
    moduleKey: "manutencao",
  },
  { name: "Ordens de Serviço", href: "/os", icon: FileText, moduleKey: "os" },
  { name: "Agenda", href: "/agenda", icon: Calendar, moduleKey: "agenda" },
  {
    name: "Contratos",
    href: "/contratos",
    icon: FileSignature,
    moduleKey: "contratos",
  },
  {
    name: "Financeiro",
    href: "/financeiro",
    icon: DollarSign,
    moduleKey: "financeiro",
  },
  {
    name: "Relatórios",
    href: "/relatorios",
    icon: BarChart3,
    moduleKey: "relatorios",
  },
];

export function Sidebar() {
  const location = useLocation();
  const { isModuleActive } = useModules();
  const { settings } = useBranding();
  const [configOpen, setConfigOpen] = useState(false);

  const navigation = navigationList.filter((item) =>
    isModuleActive(item.moduleKey),
  );

  return (
    <div 
      className="flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4 border-r border-gray-200"
      style={{ backgroundColor: settings.sidebarColor }}
    >
      <div className="flex h-16 shrink-0 items-center overflow-hidden">
        {settings.sidebarLogo ? (
          <img src={settings.sidebarLogo} alt="Logo" className="max-h-8 max-w-[40px] object-contain" />
        ) : (
          <Truck className="h-8 w-8" style={{ color: settings.primaryColor }} />
        )}
        <span className="ml-3 text-xl font-bold truncate text-white" style={{ 
          color: settings.sidebarColor === '#ffffff' ? '#111827' : '#ffffff' 
        }}>
          {settings.systemName}
        </span>
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={cn(
                        isActive
                          ? "text-white"
                          : "text-gray-400 hover:text-white hover:bg-slate-800/50",
                        "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors",
                      )}
                      style={isActive ? { backgroundColor: settings.activeMenuColor } : {}}
                    >
                      <item.icon
                        className={cn(
                          isActive
                            ? "text-white"
                            : "text-gray-400 group-hover:text-white",
                          "h-6 w-6 shrink-0 transition-colors",
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
          <li className="mt-auto">
            <Link
              to="/configuracoes"
              className={cn(
                location.pathname.startsWith("/configuracoes")
                  ? "text-white"
                  : "text-gray-400 hover:text-white hover:bg-slate-800/50",
                "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors",
              )}
              style={location.pathname.startsWith("/configuracoes") ? { backgroundColor: settings.activeMenuColor } : {}}
            >
              <Settings
                className={cn(
                   location.pathname.startsWith("/configuracoes")
                    ? "text-white"
                    : "text-gray-400 group-hover:text-white",
                  "h-6 w-6 shrink-0 transition-colors",
                )}
              />
              Configurações
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
