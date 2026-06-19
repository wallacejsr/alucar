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
  Users,
  X
} from "lucide-react";
import { mockClients } from "../data/mockData";
import { cn } from "../lib/utils";

export function Clientes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [isNewClientOpen, setIsNewClientOpen] = useState(false);

  const totalClientes = mockClients.length;
  const clientesAtivos = mockClients.filter(c => c.status === "Ativo").length;
  const clientesComPendencias = mockClients.filter(c => c.pendencias > 0).length;
  const obrasVinculadas = mockClients.reduce((acc, c) => acc + c.obrasAtivas, 0);

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = 
      client.nomeFantasia.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.razaoSocial.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.cnpj.includes(searchTerm) ||
      client.endereco.cidade.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = 
      statusFilter === "Todos" ? true :
      statusFilter === "Sem Pendências" ? client.pendencias === 0 && client.status === "Ativo" :
      statusFilter === "Ativos" ? client.status === "Ativo" :
      statusFilter === "Com Pendências" ? client.pendencias > 0 :
      statusFilter === "Inativos" ? (client.status === "Inativo" || client.status === "Bloqueado") :
      true;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string, pendencias: number) => {
    if (status === "Inativo" || status === "Bloqueado") return <XCircle className="h-5 w-5 text-gray-400" />;
    if (pendencias > 0) return <AlertTriangle className="h-5 w-5 text-orange-500" />;
    if (status === "Ativo") return <CheckCircle2 className="h-5 w-5 text-green-500" />;
    return <CheckCircle2 className="h-5 w-5 text-gray-400" />;
  };

  const getStatusBadge = (status: string, pendencias: number) => {
    if (status === "Inativo" || status === "Bloqueado") {
      return "bg-gray-50 text-gray-600 ring-gray-500/10";
    }
    if (pendencias > 0) {
      return "bg-orange-50 text-orange-700 ring-orange-600/10";
    }
    return "bg-green-50 text-green-700 ring-green-600/20";
  };
  
  const getDisplayStatus = (status: string, pendencias: number) => {
    if (status === "Inativo" || status === "Bloqueado") return status;
    if (pendencias > 0) return "Com Pendências";
    return "Ativo";
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Gestão de Clientes
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie empresas contratantes, obras vinculadas, documentos e contatos responsáveis.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsNewClientOpen(true)}
            className="block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Novo Cliente
          </button>
        </div>
      </div>

      {/* Indicadores */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-500" /> Total de Clientes
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{totalClientes}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <Users className="h-4 w-4 text-green-500" /> Clientes Ativos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{clientesAtivos}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-orange-500" /> Com Pendências
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-orange-600">{clientesComPendencias}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-indigo-500" /> Obras Vinculadas
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{obrasVinculadas}</p>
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
                placeholder="Buscar por nome, CNPJ ou cidade..."
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="mt-1 block w-48 rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
            >
              <option value="Todos">Todos os Status</option>
              <option value="Ativos">Ativos</option>
              <option value="Sem Pendências">Sem Pendências</option>
              <option value="Com Pendências">Com Pendências</option>
              <option value="Inativos">Inativos</option>
            </select>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-2">
            <button type="button" className="inline-flex items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
              <Filter className="-ml-0.5 h-4 w-4 text-gray-400" aria-hidden="true" />
              Mais Filtros
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-900">Empresa</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">CNPJ</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Cidade</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Responsável</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Obras / Pendências</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 flex-shrink-0 rounded-md bg-slate-100 flex items-center justify-center border border-slate-200">
                        <Building2 className="h-5 w-5 text-slate-500" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{client.nomeFantasia}</div>
                        <div className="text-gray-500 text-xs">{client.razaoSocial}</div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {client.cnpj}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {client.endereco.cidade} / {client.endereco.estado}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {client.responsavelPrincipal}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div className="flex gap-4">
                      <span className="text-gray-900 font-medium">{client.obrasAtivas} <span className="text-gray-500 font-normal">obras</span></span>
                      {client.pendencias > 0 && (
                        <span className="text-red-600 font-medium">{client.pendencias} <span className="text-red-400 font-normal">pendências</span></span>
                      )}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                       {getStatusIcon(client.status, client.pendencias)}
                       <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset", getStatusBadge(client.status, client.pendencias))}>
                        {getDisplayStatus(client.status, client.pendencias)}
                       </span>
                    </div>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                    <div className="flex justify-end gap-2 items-center">
                      <Link 
                        to={`/clientes/${client.id}`}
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
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Client Slide-over */}
      {isNewClientOpen && (
        <div className="relative z-50">
          <div className="fixed inset-0 bg-gray-900/80 transition-opacity" onClick={() => setIsNewClientOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white sm:max-w-md sm:ring-1 sm:ring-gray-900/10 shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold leading-6 text-gray-900">Novo Cliente</h2>
              <button
                type="button"
                className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                onClick={() => setIsNewClientOpen(false)}
              >
                <span className="sr-only">Fechar painel</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <form className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Dados Principais</h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <label htmlFor="razaoSocial" className="block font-medium text-gray-700">Razão Social *</label>
                      <input type="text" id="razaoSocial" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                    </div>
                    <div>
                      <label htmlFor="nomeFantasia" className="block font-medium text-gray-700">Nome Fantasia *</label>
                      <input type="text" id="nomeFantasia" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cnpj" className="block font-medium text-gray-700">CNPJ *</label>
                        <input type="text" id="cnpj" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                      <div>
                        <label htmlFor="ie" className="block font-medium text-gray-700">Inscrição Estadual</label>
                        <input type="text" id="ie" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-medium text-gray-900">Contato</h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="telefone" className="block font-medium text-gray-700">Telefone *</label>
                        <input type="text" id="telefone" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                      <div>
                        <label htmlFor="email" className="block font-medium text-gray-700">E-mail *</label>
                        <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="site" className="block font-medium text-gray-700">Site</label>
                      <input type="url" id="site" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-medium text-gray-900">Endereço</h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <label htmlFor="cep" className="block font-medium text-gray-700">CEP</label>
                      <input type="text" id="cep" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label htmlFor="logradouro" className="block font-medium text-gray-700">Logradouro</label>
                        <input type="text" id="logradouro" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                      <div>
                        <label htmlFor="numero" className="block font-medium text-gray-700">Número</label>
                        <input type="text" id="numero" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                        <label htmlFor="cidade" className="block font-medium text-gray-700">Cidade</label>
                        <input type="text" id="cidade" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                      <div>
                        <label htmlFor="estado" className="block font-medium text-gray-700">Estado</label>
                        <input type="text" id="estado" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border" />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsNewClientOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => setIsNewClientOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-500"
              >
                Salvar Cliente
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
