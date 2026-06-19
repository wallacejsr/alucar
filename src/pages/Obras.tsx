import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HardHat,
  X,
} from "lucide-react";
import { mockObras } from "../data/mockData";
import { cn } from "../lib/utils";

export function Obras() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todas");
  const [isNewObraOpen, setIsNewObraOpen] = useState(false);

  const totalObras = mockObras.length;
  const obrasAtivas = mockObras.filter(
    (o) => o.status === "Em Andamento",
  ).length;
  const obrasComPendencias = mockObras.filter((o) => o.pendencias > 0).length;
  const obrasFinalizadas = mockObras.filter(
    (o) => o.status === "Finalizada",
  ).length;

  const filteredObras = mockObras.filter((obra) => {
    const matchesSearch =
      obra.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obra.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obra.endereco.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obra.responsavel.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "Todas"
        ? true
        : statusFilter === "Com Pendências"
          ? obra.pendencias > 0
          : statusFilter === "Planejadas"
            ? obra.status === "Planejada"
            : statusFilter === "Em Andamento"
              ? obra.status === "Em Andamento"
              : statusFilter === "Finalizadas"
                ? obra.status === "Finalizada"
                : statusFilter === "Canceladas"
                  ? obra.status === "Cancelada"
                  : true;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string, pendencias: number) => {
    if (status === "Cancelada" || status === "Pausada") {
      return "bg-gray-50 text-gray-600 ring-gray-500/10";
    }
    if (pendencias > 0) {
      return "bg-orange-50 text-orange-700 ring-orange-600/10";
    }
    if (status === "Finalizada") {
      return "bg-blue-50 text-blue-700 ring-blue-600/20";
    }
    if (status === "Planejada") {
      return "bg-purple-50 text-purple-700 ring-purple-600/20";
    }
    return "bg-green-50 text-green-700 ring-green-600/20";
  };

  const getDisplayStatus = (status: string, pendencias: number) => {
    if (pendencias > 0 && status !== "Cancelada" && status !== "Finalizada")
      return "Com Pendências";
    return status;
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Gestão de Obras
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie obras, projetos, clientes vinculados, documentação exigida
            e status operacional.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsNewObraOpen(true)}
            className="block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Nova Obra
          </button>
        </div>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <HardHat className="h-4 w-4 text-blue-500" /> Total de Obras
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{totalObras}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500" /> Obras Ativas
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">
              {obrasAtivas}
            </p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-orange-500" /> Com Pendências
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-orange-600">
              {obrasComPendencias}
            </p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-indigo-500" /> Finalizadas
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">
              {obrasFinalizadas}
            </p>
          </dd>
        </div>
      </div>

      {/* Listagem */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200 p-4 sm:flex sm:items-center sm:justify-between gap-4">
          <div className="flex flex-1 gap-4">
            <div className="relative flex-1 max-w-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="search"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Buscar por nome, cliente, cidade..."
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-1 block w-48 rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
            >
              <option value="Todas">Todas as Obras</option>
              <option value="Planejadas">Planejadas</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Com Pendências">Com Pendências</option>
              <option value="Finalizadas">Finalizadas</option>
              <option value="Canceladas">Canceladas</option>
            </select>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
            >
              <Filter
                className="-ml-0.5 h-4 w-4 text-gray-400"
                aria-hidden="true"
              />
              Mais Filtros
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-900"
                >
                  Nome da Obra
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Cliente
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Cidade/UF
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
                  Data de Início
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                >
                  Status
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredObras.length > 0 ? (
                filteredObras.map((obra) => (
                  <tr key={obra.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 flex-shrink-0 rounded-md bg-orange-50 flex items-center justify-center border border-orange-100">
                          <HardHat className="h-5 w-5 text-orange-500" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            {obra.nome}
                          </div>
                          {obra.pendencias > 0 && (
                            <div className="text-red-500 text-xs font-medium">
                              {obra.pendencias} pendências
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 font-medium">
                      {obra.clienteNome}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {obra.endereco.cidade}/{obra.endereco.estado}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {obra.responsavel}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {new Date(obra.dataInicio).toLocaleDateString("pt-BR")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset uppercase",
                          getStatusBadge(obra.status, obra.pendencias),
                        )}
                      >
                        {getDisplayStatus(obra.status, obra.pendencias)}
                      </span>
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 items-center">
                        <Link
                          to={`/obras/${obra.id}`}
                          className="text-blue-600 hover:text-blue-900 font-semibold"
                        >
                          Visualizar
                        </Link>
                        <button className="text-gray-400 hover:text-gray-500">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center text-sm text-gray-500"
                  >
                    <HardHat className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-gray-900 font-medium">
                      Nenhuma obra encontrada.
                    </p>
                    <p className="text-gray-500 mt-1">
                      Tente ajustar os filtros selecionados.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Obra Slide-over */}
      {isNewObraOpen && (
        <div className="relative z-50">
          <div
            className="fixed inset-0 bg-gray-900/80 transition-opacity"
            onClick={() => setIsNewObraOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white sm:max-w-md sm:ring-1 sm:ring-gray-900/10 shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold leading-6 text-gray-900">
                Nova Obra
              </h2>
              <button
                type="button"
                className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                onClick={() => setIsNewObraOpen(false)}
              >
                <span className="sr-only">Fechar painel</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">
                    Dados da Obra
                  </h3>
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <label className="block font-medium text-gray-700">
                        Nome da Obra *
                      </label>
                      <input
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700">
                        Cliente Vinculado *
                      </label>
                      <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border">
                        <option>Selecione um cliente</option>
                        <option>Construtora Alpha S.A.</option>
                        <option>Indústria Beta Ltda</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700">
                        Responsável da Obra *
                      </label>
                      <input
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-medium text-gray-700">
                          Telefone
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700">
                          E-mail
                        </label>
                        <input
                          type="email"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">
                    Planejamento
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block font-medium text-gray-700">
                        Data de Início *
                      </label>
                      <input
                        type="date"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-700">
                        Previsão de Término
                      </label>
                      <input
                        type="date"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block font-medium text-gray-700">
                        Status
                      </label>
                      <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border">
                        <option>Planejada</option>
                        <option>Em Andamento</option>
                        <option>Pausada</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-medium text-gray-900 mb-4">
                    Endereço
                  </h3>
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <label className="block font-medium text-gray-700">
                        CEP
                      </label>
                      <input
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label className="block font-medium text-gray-700">
                          Logradouro
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700">
                          Número
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-medium text-gray-700">
                          Cidade
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-gray-700">
                          Estado
                        </label>
                        <input
                          type="text"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsNewObraOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => setIsNewObraOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-500"
              >
                Salvar Obra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
