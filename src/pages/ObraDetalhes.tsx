import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mockObras } from "../data/mockData";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Users,
  HardHat,
  History,
  Shield,
  Download,
  MoreVertical,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { cn } from "../lib/utils";

const tabs = [
  { id: "geral", name: "Dados Gerais", icon: Building2 },
  { id: "documentos", name: "Documentos Exigidos", icon: FileText },
  { id: "equipe", name: "Equipe / Funcionários", icon: Users },
  { id: "sst", name: "SST", icon: Shield },
  { id: "historico", name: "Histórico", icon: History },
];

export function ObraDetalhes() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("geral");

  const obra = mockObras.find((o) => o.id === id);

  if (!obra) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <HardHat className="h-12 w-12 text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">
          Obra não encontrada
        </h2>
        <p className="text-gray-500 mt-2">
          A obra solicitada não existe ou foi removida.
        </p>
        <Link
          to="/obras"
          className="mt-6 text-blue-600 font-semibold hover:text-blue-500 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar para Obras
        </Link>
      </div>
    );
  }

  const getStatusBadgeColor = (status: string, pendencias: number) => {
    if (status === "Cancelada" || status === "Pausada")
      return "bg-gray-100 text-gray-700 ring-gray-600/20";
    if (pendencias > 0)
      return "bg-orange-100 text-orange-800 ring-orange-600/20";
    if (status === "Finalizada")
      return "bg-blue-100 text-blue-800 ring-blue-600/20";
    if (status === "Planejada")
      return "bg-purple-100 text-purple-800 ring-purple-600/20";
    return "bg-green-100 text-green-800 ring-green-600/20";
  };

  const pendenciasList = [
    ...obra.documentos
      .filter((d) => d.status !== "Em dia")
      .map((d) => `Documento ${d.status.toLowerCase()}: ${d.nome}`),
    ...obra.funcionarios
      .filter(
        (f) =>
          f.situacaoDocumental !== "Regular" || f.statusAptidao !== "Apto",
      )
      .map(
        (f) =>
          `Funcionário ${f.nome}: ${f.situacaoDocumental !== "Regular" ? "Documentação irregular" : "Aptidão pendente"}`,
      ),
  ];

  return (
    <div className="space-y-6 pb-8">
      <div>
        <Link
          to="/obras"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para obras
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-orange-500 to-amber-600"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-12 sm:-mt-10">
            <div className="h-24 w-24 rounded-lg bg-white p-2 shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
              <HardHat className="h-12 w-12 text-orange-500" />
            </div>
            <div className="flex-1 pb-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {obra.nome}
                  </h1>
                  <p className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" /> {obra.clienteNome}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-semibold ring-1 ring-inset uppercase",
                      getStatusBadgeColor(obra.status, obra.pendencias),
                    )}
                  >
                    {obra.status === "Cancelada" ||
                    obra.status === "Pausada" ? (
                      <XCircle className="h-4 w-4" />
                    ) : obra.pendencias > 0 ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    {obra.pendencias > 0 &&
                    obra.status !== "Finalizada" &&
                    obra.status !== "Cancelada"
                      ? "Com Pendências"
                      : obra.status}
                  </span>
                  <button className="bg-white p-2 rounded-md shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Left */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gray-400" />
              Conformidade da Obra
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      obra.conformidade >= 90
                        ? "bg-green-500"
                        : obra.conformidade >= 70
                          ? "bg-yellow-400"
                          : "bg-red-500",
                    )}
                    style={{ width: `${obra.conformidade}%` }}
                  ></div>
                </div>
              </div>
              <span
                className={cn(
                  "font-bold text-lg",
                  obra.conformidade >= 90
                    ? "text-green-600"
                    : obra.conformidade >= 70
                      ? "text-yellow-600"
                      : "text-red-600",
                )}
              >
                {obra.conformidade}%
              </span>
            </div>
            {obra.pendencias > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-red-600 font-medium mb-2">
                  Possui {obra.pendencias} pendências abertas:
                </p>
                <ul className="space-y-2">
                  {pendenciasList.map((pendencia, index) => (
                    <li key={index} className="text-xs text-gray-600 flex items-start gap-2">
                      <span className="mt-0.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-400"></span>
                      <span>{pendencia}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Localização</h3>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
              <div className="text-sm text-gray-600">
                <p>
                  {obra.endereco.logradouro}, {obra.endereco.numero}
                </p>
                <p>
                  {obra.endereco.bairro} - {obra.endereco.cep}
                </p>
                <p className="font-medium mt-1">
                  {obra.endereco.cidade}/{obra.endereco.estado}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Responsável</h3>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-gray-400 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {obra.responsavel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-600">
                {obra.telefoneResponsavel}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-600">
                {obra.emailResponsavel}
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200 px-2 sm:px-6">
              <nav
                className="-mb-px flex space-x-6 overflow-x-auto"
                aria-label="Tabs"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      activeTab === tab.id
                        ? "border-orange-500 text-orange-600"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700",
                      "whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center gap-2",
                    )}
                  >
                    <tab.icon
                      className={cn(
                        "h-4 w-4",
                        activeTab === tab.id
                          ? "text-orange-600"
                          : "text-gray-400",
                      )}
                    />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {activeTab === "geral" && (
                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">
                      Cronograma
                    </h4>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-8 w-8 text-blue-100 fill-blue-600" />
                        <div>
                          <dt className="text-xs font-medium text-gray-500">
                            Data de Início
                          </dt>
                          <dd className="text-sm text-gray-900 font-medium">
                            {new Date(obra.dataInicio).toLocaleDateString(
                              "pt-BR",
                            )}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-8 w-8 text-orange-100 fill-orange-600" />
                        <div>
                          <dt className="text-xs font-medium text-gray-500">
                            Previsão de Término
                          </dt>
                          <dd className="text-sm text-gray-900 font-medium">
                            {obra.previsaoTermino
                              ? new Date(
                                  obra.previsaoTermino,
                                ).toLocaleDateString("pt-BR")
                              : "-"}
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">
                      Informações Adicionais
                    </h4>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Tipo de Serviço
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {obra.informacoesAdicionais.tipoServico}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Grau de Risco
                        </dt>
                        <dd className="mt-1">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
                              obra.informacoesAdicionais.grauRisco === "Alto"
                                ? "bg-red-50 text-red-700 ring-red-600/10"
                                : obra.informacoesAdicionais.grauRisco ===
                                    "Médio"
                                  ? "bg-orange-50 text-orange-700 ring-orange-600/10"
                                  : "bg-green-50 text-green-700 ring-green-600/10",
                            )}
                          >
                            {obra.informacoesAdicionais.grauRisco}
                          </span>
                        </dd>
                      </div>
                      <div className="md:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">
                          Requisitos de Acesso
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {obra.informacoesAdicionais.requisitosAcesso}
                        </dd>
                      </div>
                      {obra.informacoesAdicionais.observacoes && (
                        <div className="md:col-span-2">
                          <dt className="text-sm font-medium text-gray-500">
                            Observações
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900 bg-gray-50 p-4 rounded-md border border-gray-100">
                            {obra.informacoesAdicionais.observacoes}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              )}

              {activeTab === "documentos" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      Documentos Exigidos
                    </h3>
                    <button className="flex items-center gap-1.5 text-sm font-semibold bg-orange-50 text-orange-700 px-3 py-1.5 rounded-md hover:bg-orange-100">
                      <Plus className="h-4 w-4" /> Novo Documento
                    </button>
                  </div>
                  {obra.documentos.length > 0 ? (
                    <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Documento / Tipo
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Responsável
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Validade
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Status
                            </th>
                            <th scope="col" className="relative py-3 pl-3 pr-4">
                              <span className="sr-only">Ações</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {obra.documentos.map((doc) => (
                            <tr key={doc.id}>
                              <td className="whitespace-nowrap px-4 py-3 text-sm">
                                <div className="font-medium text-gray-900">
                                  {doc.nome}
                                </div>
                                <div className="text-gray-500">{doc.tipo}</div>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                {doc.responsavel}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                {doc.dataValidade
                                  ? new Date(
                                      doc.dataValidade,
                                    ).toLocaleDateString("pt-BR")
                                  : "-"}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-sm">
                                <span
                                  className={cn(
                                    "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                    doc.status === "Em dia"
                                      ? "bg-green-50 text-green-700 ring-green-600/20"
                                      : doc.status === "Vencendo"
                                        ? "bg-orange-50 text-orange-700 ring-orange-600/20"
                                        : doc.status === "Pendente"
                                          ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20"
                                          : "bg-red-50 text-red-700 ring-red-600/10",
                                  )}
                                >
                                  {doc.status}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-right text-sm">
                                <button className="text-gray-400 hover:text-orange-600">
                                  <Download className="h-5 w-5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                      Nenhum documento exigido cadastrado.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "equipe" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      Funcionários Vinculados
                    </h3>
                    <button className="flex items-center gap-1.5 text-sm font-semibold bg-orange-50 text-orange-700 px-3 py-1.5 rounded-md hover:bg-orange-100">
                      <Plus className="h-4 w-4" /> Vincular
                    </button>
                  </div>
                  {obra.funcionarios.length > 0 ? (
                    <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Funcionário / Cargo
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Treinamentos
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Situação Doc.
                            </th>
                            <th
                              scope="col"
                              className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase"
                            >
                              Aptidão
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {obra.funcionarios.map((func) => (
                            <tr key={func.id}>
                              <td className="whitespace-nowrap px-4 py-3 text-sm">
                                <div className="font-medium text-gray-900">
                                  {func.nome}
                                </div>
                                <div className="text-gray-500">
                                  {func.cargo}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-500">
                                <div className="flex flex-wrap gap-1">
                                  {func.treinamentos.map((t) => (
                                    <span
                                      key={t}
                                      className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-sm">
                                <span
                                  className={cn(
                                    "inline-block h-2 w-2 rounded-full mr-2",
                                    func.situacaoDocumental === "Regular"
                                      ? "bg-green-500"
                                      : "bg-red-500",
                                  )}
                                ></span>
                                <span className="text-gray-700">
                                  {func.situacaoDocumental}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-sm">
                                <span
                                  className={cn(
                                    "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                    func.statusAptidao === "Apto"
                                      ? "bg-green-50 text-green-700 ring-green-600/20"
                                      : func.statusAptidao === "Pendente"
                                        ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20"
                                        : "bg-red-50 text-red-700 ring-red-600/10",
                                  )}
                                >
                                  {func.statusAptidao}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                      Nenhum funcionário vinculado.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "sst" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      Registros de Segurança (SST)
                    </h3>
                    <button className="flex items-center gap-1.5 text-sm font-semibold bg-orange-50 text-orange-700 px-3 py-1.5 rounded-md hover:bg-orange-100">
                      <Plus className="h-4 w-4" /> Novo Registro
                    </button>
                  </div>
                  {obra.sst.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {obra.sst.map((s) => (
                        <div
                          key={s.id}
                          className="border border-gray-200 rounded-lg p-4 shadow-sm flex items-start justify-between bg-white"
                        >
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <span className="inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-800 uppercase">
                                {s.tipo}
                              </span>
                              <span className="text-sm font-medium text-gray-500 flex items-center gap-1">
                                <Calendar className="w-4 h-4" />{" "}
                                {new Date(s.data).toLocaleDateString("pt-BR")}
                              </span>
                            </div>
                            <p className="text-sm font-medium text-gray-900 mt-2">
                              Responsável:{" "}
                              <span className="font-normal text-gray-600">
                                {s.responsavel}
                              </span>
                            </p>
                            {s.observacoes && (
                              <p className="text-sm text-gray-600 mt-1">
                                {s.observacoes}
                              </p>
                            )}
                          </div>
                          <button className="text-gray-400 hover:text-blue-600 p-2">
                            <Download className="h-5 w-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                      Nenhum registro de SST.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "historico" && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-6">
                    Histórico da Obra
                  </h3>
                  <div className="flow-root">
                    <ul role="list" className="-mb-8">
                      {obra.historico.length > 0 ? (
                        obra.historico.map((event, eventIdx) => (
                          <li key={event.id}>
                            <div className="relative pb-8">
                              {eventIdx !== obra.historico.length - 1 ? (
                                <span
                                  className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200"
                                  aria-hidden="true"
                                />
                              ) : null}
                              <div className="relative flex space-x-3">
                                <div>
                                  <span className="h-8 w-8 rounded-full bg-orange-50 flex items-center justify-center ring-8 ring-white">
                                    <History className="h-4 w-4 text-orange-500" />
                                  </span>
                                </div>
                                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                  <div>
                                    <p className="text-sm text-gray-500 font-medium">
                                      [{event.usuario}]{" "}
                                      <span className="font-normal">
                                        {event.descricao}
                                      </span>
                                    </p>
                                  </div>
                                  <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                    <time dateTime={event.data}>
                                      {new Date(event.data).toLocaleDateString(
                                        "pt-BR",
                                      )}{" "}
                                      às {event.hora}
                                    </time>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-8">
                          Nenhum registro no histórico.
                        </p>
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
