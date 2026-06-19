import React from "react";
import { Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  FileText,
  GraduationCap,
  Users,
  AlertTriangle,
  FolderOpen,
  CheckCircle2,
  FileWarning,
} from "lucide-react";
import { mockAlerts } from "../data/mockData";
import { useModules } from "../contexts/ModuleContext";
import { cn } from "../lib/utils";

const docsData = [
  { name: "Em dia", value: 124, color: "#10B981" },
  { name: "Vencendo", value: 12, color: "#F59E0B" },
  { name: "Vencidos", value: 3, color: "#EF4444" },
];

const treinamentosData = [
  { name: "Válidos", value: 340, color: "#10B981" },
  { name: "Vencendo", value: 25, color: "#F59E0B" },
  { name: "Vencidos", value: 8, color: "#EF4444" },
];

const proximosVencimentos = [
  {
    id: 1,
    tipo: "Documento",
    nome: "Alvará de Funcionamento",
    responsavel: "Empresa",
    vencimento: "2023-11-01",
    dias: 15,
    module: "documentos",
  },
  {
    id: 2,
    tipo: "Treinamento",
    nome: "NR35 - Trabalho em Altura",
    responsavel: "João Silva",
    vencimento: "2023-10-26",
    dias: 10,
    module: "treinamentos",
  },
  {
    id: 3,
    tipo: "SST",
    nome: "PCMSO",
    responsavel: "Empresa",
    vencimento: "2023-11-16",
    dias: 30,
    module: "sst",
  },
  {
    id: 4,
    tipo: "SST",
    nome: "PGR",
    responsavel: "Empresa",
    vencimento: "2023-12-05",
    dias: 49,
    module: "sst",
  },
  {
    id: 5,
    tipo: "Treinamento",
    nome: "NR11 - Movimentação",
    responsavel: "Carlos Gomes",
    vencimento: "2023-11-05",
    dias: 19,
    module: "treinamentos",
  },
];

export function Dashboard() {
  const { isModuleActive } = useModules();

  const activeVencimentos = proximosVencimentos
    .filter((v) => isModuleActive(v.module as any))
    .sort((a, b) => a.dias - b.dias);

  const activeAlerts = mockAlerts.filter((alert) => isModuleActive(alert.modulo));

  const getAlertIconColor = (prioridade: string) => {
    switch (prioridade) {
      case "Crítico":
        return "text-red-500 bg-red-50";
      case "Alto":
        return "text-orange-500 bg-orange-50";
      case "Médio":
        return "text-yellow-500 bg-yellow-50";
      default:
        return "text-blue-500 bg-blue-50";
    }
  };

  const getAlertBadgeColor = (prioridade: string) => {
    switch (prioridade) {
      case "Crítico":
        return "bg-red-50 text-red-700 ring-red-600/10";
      case "Alto":
        return "bg-orange-50 text-orange-700 ring-orange-600/10";
      case "Médio":
        return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      default:
        return "bg-blue-50 text-blue-700 ring-blue-600/20";
    }
  };

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Central de Conformidade
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Monitore documentos, treinamentos, SST e exigências operacionais da
          empresa em tempo real.
        </p>
      </div>

      {/* Card Conformidade Geral */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-base font-semibold leading-6 text-gray-900 mb-4">
          Conformidade Geral
        </h2>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-end gap-3 flex-shrink-0">
            <span className="text-5xl font-bold tracking-tight text-gray-900">
              92%
            </span>
            <span className="text-sm font-semibold text-green-600 mb-1.5 flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-md">
              <CheckCircle2 className="h-4 w-4" /> Excelente
            </span>
          </div>
          <div className="flex-1 w-full">
            <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full"
                style={{ width: "92%" }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs font-medium text-gray-500">
              <span>Crítico</span>
              <span>Atenção</span>
              <span>Bom</span>
              <span className="text-green-600">Excelente</span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicadores Principais */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isModuleActive("documentos") && (
          <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
            <dt>
              <div className="absolute rounded-md bg-orange-100 p-3">
                <FileWarning
                  className="h-6 w-6 text-orange-600"
                  aria-hidden="true"
                />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">
                Documentos vencendo
              </p>
            </dt>
            <dd className="ml-16 flex items-baseline mt-1">
              <p className="text-2xl font-semibold text-gray-900">12</p>
              <p className="ml-2 flex items-baseline text-xs font-medium text-gray-500">
                próx. 30 dias
              </p>
            </dd>
          </div>
        )}

        {isModuleActive("treinamentos") && (
          <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
            <dt>
              <div className="absolute rounded-md bg-orange-100 p-3">
                <GraduationCap
                  className="h-6 w-6 text-orange-600"
                  aria-hidden="true"
                />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">
                Treinamentos vencendo
              </p>
            </dt>
            <dd className="ml-16 flex items-baseline mt-1">
              <p className="text-2xl font-semibold text-gray-900">7</p>
              <p className="ml-2 flex items-baseline text-xs font-medium text-gray-500">
                próx. 30 dias
              </p>
            </dd>
          </div>
        )}

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt>
            <div className="absolute rounded-md bg-green-100 p-3">
              <Users className="h-6 w-6 text-green-600" aria-hidden="true" />
            </div>
            <p className="ml-16 truncate text-sm font-medium text-gray-500">
              Funcionários aptos
            </p>
          </dt>
          <dd className="ml-16 flex items-baseline mt-1">
            <p className="text-2xl font-semibold text-gray-900">
              128{" "}
              <span className="text-lg text-gray-400 font-medium">/ 142</span>
            </p>
          </dd>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt>
            <div className="absolute rounded-md bg-red-100 p-3">
              <AlertTriangle
                className="h-6 w-6 text-red-600"
                aria-hidden="true"
              />
            </div>
            <p className="ml-16 truncate text-sm font-medium text-gray-500">
              Pendências críticas
            </p>
          </dt>
          <dd className="ml-16 flex items-baseline mt-1">
            <p className="text-2xl font-semibold text-red-600">4</p>
            <p className="ml-2 flex items-baseline text-xs font-medium text-red-500">
              requerem ação
            </p>
          </dd>
        </div>
      </div>

      {/* Gráficos em Pizza */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {isModuleActive("documentos") && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-base font-semibold leading-6 text-gray-900 mb-4">
              Situação dos Documentos
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={docsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {docsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #E5E7EB",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{ color: "#1F2937", fontWeight: 500 }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {isModuleActive("treinamentos") && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-base font-semibold leading-6 text-gray-900 mb-4">
              Situação dos Treinamentos
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={treinamentosData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {treinamentosData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #E5E7EB",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{ color: "#1F2937", fontWeight: 500 }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* Próximos Vencimentos */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200 px-6 py-5">
          <h3 className="text-base font-semibold leading-6 text-gray-900">
            Próximos Vencimentos
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-900"
                >
                  Tipo
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Nome
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Responsável
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Vencimento
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-right text-sm font-semibold text-gray-900 pr-6"
                >
                  Dias Restantes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {activeVencimentos.map((item) => (
                <tr key={item.id}>
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                    {item.tipo}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {item.nome}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {item.responsavel}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {new Date(item.vencimento).toLocaleDateString("pt-BR")}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-right pr-6">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
                        item.dias <= 15
                          ? "bg-red-50 text-red-700 ring-red-600/10"
                          : item.dias <= 30
                            ? "bg-orange-50 text-orange-700 ring-orange-600/10"
                            : "bg-yellow-50 text-yellow-800 ring-yellow-600/20",
                      )}
                    >
                      {item.dias} dias
                    </span>
                  </td>
                </tr>
              ))}
              {activeVencimentos.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-8 text-center text-sm text-gray-500"
                  >
                    Nenhum vencimento próximo encontrado para os módulos ativos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alertas e Pendências */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold leading-6 text-gray-900">
            Alertas e Pendências
          </h2>
          <Link
            to="/alertas"
            className="text-sm font-semibold text-blue-600 hover:text-blue-500"
          >
            Ver todos os alertas <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {activeAlerts.length > 0 ? (
          <ul role="list" className="divide-y divide-gray-100">
            {activeAlerts.map((alert) => (
              <li key={alert.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start gap-x-4">
                  <div
                    className={cn(
                      "rounded-full p-2 mt-0.5",
                      getAlertIconColor(alert.prioridade),
                    )}
                  >
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-x-2">
                      <p className="text-sm font-semibold text-gray-900">
                        {alert.titulo}
                      </p>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset",
                          getAlertBadgeColor(alert.prioridade),
                        )}
                      >
                        {alert.prioridade}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {alert.descricao}
                    </p>
                    <p className="mt-1.5 text-xs text-gray-400 font-medium">
                      Registrado em{" "}
                      {new Date(alert.dataCriacao).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-slate-400 text-sm">
            <CheckCircle2 className="h-10 w-10 text-slate-200 mb-3" />
            <p>Nenhuma pendência para a sua empresa.</p>
          </div>
        )}
      </div>
    </div>
  );
}
