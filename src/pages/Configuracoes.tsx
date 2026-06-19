import React from "react";
import { Link, useLocation, Outlet, Navigate } from "react-router-dom";
import { cn } from "../lib/utils";
import {
  Settings,
  Building,
  Users,
  Grip,
  Bell,
  Shield,
  Network,
  Palette,
} from "lucide-react";

const tabs = [
  { name: "Geral", href: "/configuracoes/geral", icon: Settings },
  { name: "Empresa", href: "/configuracoes/empresa", icon: Building },
  {
    name: "Usuários e Permissões",
    href: "/configuracoes/usuarios",
    icon: Users,
  },
  { name: "Módulos", href: "/configuracoes/modulos", icon: Grip },
  { name: "Notificações", href: "/configuracoes/notificacoes", icon: Bell },
  { name: "Segurança", href: "/configuracoes/seguranca", icon: Shield },
  { name: "Integrações", href: "/configuracoes/integracoes", icon: Network },
  { name: "Aparência / Layout", href: "/configuracoes/aparencia", icon: Palette },
];

export function Configuracoes() {
  const location = useLocation();

  return (
    <div>
      <div className="sm:flex sm:items-center mb-6">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Configurações Base
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie as preferências da empresa, usuários, módulos e integrações
            do sistema.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <nav className="flex flex-col gap-y-1">
            {tabs.map((tab) => {
              const isActive = location.pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.name}
                  to={tab.href}
                  className={cn(
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-gray-700 hover:text-blue-700 hover:bg-gray-50",
                    "group flex gap-x-3 rounded-md p-2.5 text-sm leading-6 font-medium",
                  )}
                >
                  <tab.icon
                    className={cn(
                      isActive
                        ? "text-blue-700"
                        : "text-gray-400 group-hover:text-blue-700",
                      "h-5 w-5 shrink-0",
                    )}
                    aria-hidden="true"
                  />
                  {tab.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="lg:col-span-3">
          {location.pathname === "/configuracoes" && (
            <Navigate to="/configuracoes/geral" replace />
          )}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
