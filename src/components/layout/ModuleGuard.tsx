import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Lock } from "lucide-react";
import { useModules } from "../../contexts/ModuleContext";
import { ModuleKey } from "../../types";

export function ModuleGuard({
  moduleKey,
  children,
}: {
  moduleKey: ModuleKey;
  children?: React.ReactNode;
}) {
  const { isModuleActive } = useModules();

  if (!isModuleActive(moduleKey)) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-[50vh]">
        <div className="rounded-full bg-slate-100 p-6 mb-4">
          <Lock className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Módulo Inativo</h2>
        <p className="mt-2 text-slate-500 max-w-md">
          Este módulo está desativado para a sua empresa. Para utilizá-lo,
          solicite a ativação ao administrador do sistema no Gerenciador de
          Módulos.
        </p>
      </div>
    );
  }

  return <>{children || <Outlet />}</>;
}
