import React from "react";
import { useModules } from "../contexts/ModuleContext";
import { Settings, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../lib/utils";
import { ModuleKey } from "../types";

export function ConfiguracoesModulos() {
  const { modules, toggleModule } = useModules();

  const handleToggle = (key: ModuleKey) => {
    toggleModule(key);
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Gerenciador de Módulos
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Ative ou desative módulos do sistema de acordo com o plano
            contratado. Apenas módulos ativos estarão visíveis no menu lateral e
            para as permissões dos usuários.
          </p>
        </div>
      </div>

      <div className="mt-6 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                    >
                      Nome do Módulo
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Descrição
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Data de Ativação
                    </th>
                    <th
                      scope="col"
                      className="relative py-3.5 pl-3 pr-4 sm:pr-6 whitespace-nowrap"
                    >
                      Ação Principal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {modules.map((module) => (
                    <tr
                      key={module.id}
                      className={cn(!module.ativo && "bg-gray-50/50")}
                    >
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {module.nome}
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-500 max-w-sm">
                        {module.descricao}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {module.ativo ? (
                          <span className="inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 bg-green-50">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Ativo
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 bg-gray-50">
                            <XCircle className="h-3.5 w-3.5" />
                            Inativo
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {module.ativo && module.dataAtivacao
                          ? new Date(module.dataAtivacao).toLocaleDateString(
                              "pt-BR",
                            )
                          : module.key === "dashboard"
                            ? "Padrão do Sistema"
                            : "-"}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleToggle(module.key)}
                          disabled={module.key === "dashboard"}
                          className={cn(
                            "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2",
                            module.ativo ? "bg-blue-600" : "bg-gray-200",
                            module.key === "dashboard" &&
                              "cursor-not-allowed opacity-50",
                          )}
                          role="switch"
                          aria-checked={module.ativo}
                        >
                          <span className="sr-only">Toggle module</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                              module.ativo ? "translate-x-5" : "translate-x-0",
                            )}
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
