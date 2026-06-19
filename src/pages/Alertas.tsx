import React, { useState } from "react";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Filter,
  MoreVertical,
  ShieldAlert,
  BellRing
} from "lucide-react";
import { mockAlerts } from "../data/mockData";
import { cn } from "../lib/utils";

const tabs = [
  { id: 'todos', name: 'Todos' },
  { id: 'criticos', name: 'Críticos' },
  { id: 'altos', name: 'Altos' },
  { id: 'medios', name: 'Médios' },
  { id: 'informativos', name: 'Informativos' },
  { id: 'nao-lidos', name: 'Não lidos' },
  { id: 'resolvidos', name: 'Resolvidos' },
];

export function Alertas() {
  const [activeTab, setActiveTab] = useState('todos');

  const totalAlerts = mockAlerts.length;
  const criticalAlerts = mockAlerts.filter(a => a.prioridade === 'Crítico').length;
  const highAlerts = mockAlerts.filter(a => a.prioridade === 'Alto').length;
  const mediumAlerts = mockAlerts.filter(a => a.prioridade === 'Médio').length;
  const resolvedAlerts = mockAlerts.filter(a => a.status === 'Resolvido' || a.status === 'Ignorado').length; // using resolved broadly
  
  const resolverRate = totalAlerts > 0 ? Math.round((resolvedAlerts / totalAlerts) * 100) : 0;

  const filteredAlerts = mockAlerts.filter(alert => {
    if (activeTab === 'todos') return true;
    if (activeTab === 'criticos') return alert.prioridade === 'Crítico';
    if (activeTab === 'altos') return alert.prioridade === 'Alto';
    if (activeTab === 'medios') return alert.prioridade === 'Médio';
    if (activeTab === 'informativos') return alert.prioridade === 'Informativo';
    if (activeTab === 'nao-lidos') return alert.status === 'Novo';
    if (activeTab === 'resolvidos') return alert.status === 'Resolvido';
    return true;
  });

  const getAlertIconColor = (prioridade: string) => {
    switch (prioridade) {
      case "Crítico": return "text-red-500 bg-red-50";
      case "Alto": return "text-orange-500 bg-orange-50";
      case "Médio": return "text-yellow-500 bg-yellow-50";
      default: return "text-blue-500 bg-blue-50";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Novo": return "bg-blue-50 text-blue-700 ring-blue-600/20";
      case "Em análise": return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Resolvido": return "bg-green-50 text-green-700 ring-green-600/20";
      case "Ignorado": return "bg-gray-50 text-gray-600 ring-gray-600/10";
      default: return "bg-gray-50 text-gray-600 ring-gray-600/10";
    }
  };

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Central de Alertas
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Gerencie e acompanhe todos os alertas, pendências e riscos da operação do sistema.
        </p>
      </div>

      {/* Indicadores Principais */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <BellRing className="h-4 w-4 text-gray-400" /> Total
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{totalAlerts}</p>
          </dd>
        </div>
        
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-red-500" /> Críticos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-red-600">{criticalAlerts}</p>
          </dd>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-orange-500" /> Altos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-orange-500">{highAlerts}</p>
          </dd>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" /> Médios
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-yellow-500">{mediumAlerts}</p>
          </dd>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500" /> Resolvidos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-green-600">{resolvedAlerts}</p>
          </dd>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200 lg:col-span-1">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            Taxa de Resolução
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{resolverRate}%</p>
          </dd>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="sm:flex sm:items-center px-6 py-4">
            <div className="sm:flex-auto">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                Lista de Pendências
              </h3>
            </div>
            <div className="mt-4 sm:ml-16 sm:mt-0 flex gap-3">
               <button type="button" className="inline-flex items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <Filter className="-ml-0.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                Módulos
              </button>
            </div>
          </div>
          
          <div className="px-6 border-t border-gray-200">
            <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 w-auto'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 w-auto',
                    'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium'
                  )}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-900">ID</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Alerta</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Prioridade</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Módulo/Categoria</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Responsável</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Limite / Status</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredAlerts.length > 0 ? filteredAlerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                    {alert.id.toUpperCase()}
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-500 flex items-start gap-x-3">
                    <div className={cn("rounded-full p-2 mt-0.5", getAlertIconColor(alert.prioridade))}>
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{alert.titulo}</p>
                      <p className="text-gray-500 max-w-sm truncate" title={alert.descricao}>{alert.descricao}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset uppercase", 
                      alert.prioridade === 'Crítico' ? "bg-red-50 text-red-700 ring-red-600/10" :
                      alert.prioridade === 'Alto' ? "bg-orange-50 text-orange-700 ring-orange-600/10" :
                      alert.prioridade === 'Médio' ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20" :
                      "bg-blue-50 text-blue-700 ring-blue-600/20"
                    )}>
                      {alert.prioridade}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <p className="font-medium text-gray-900 capitalize">{alert.modulo}</p>
                    <p className="text-xs text-gray-400">{alert.categoria}</p>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {alert.responsavel || '-'}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {alert.dataLimite ? (
                       <p className="font-medium text-gray-900 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-gray-400" /> {new Date(alert.dataLimite).toLocaleDateString('pt-BR')}</p>
                    ) : (
                      <p className="font-medium text-gray-400">-</p>
                    )}
                    <span className={cn("inline-flex mt-1 items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset", getStatusBadge(alert.status))}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                    <button type="button" className="text-gray-400 hover:text-gray-500">
                      <MoreVertical className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-gray-500">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-gray-900 font-medium">Nenhum alerta encontrado</p>
                    <p className="text-gray-500 mt-1">Tente ajustar os filtros selecionados.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
