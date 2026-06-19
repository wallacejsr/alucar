import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Filter,
  Users,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MoreVertical,
  Shield,
  FileText,
  UserCheck,
  Award,
  BookOpen,
  X // imported X
} from "lucide-react";
import { mockEmployees } from "../data/mockData";
import { cn } from "../lib/utils";

export function Funcionarios() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [aptidaoFilter, setAptidaoFilter] = useState("Todas");
  const [isNewEmployeeOpen, setIsNewEmployeeOpen] = useState(false);

  // Indicators
  const totalEmployees = mockEmployees.length;
  const activeEmployees = mockEmployees.filter(e => e.status === "Ativo").length;
  const aptEmployees = mockEmployees.filter(e => e.aptidao === "Apto").length;
  const pendingEmployees = mockEmployees.filter(e => e.aptidao === "Pendente").length;
  const blockedEmployees = mockEmployees.filter(e => e.aptidao === "Bloqueado").length;
  
  let expiringTrainings = 0;
  let expiringAsos = 0;
  mockEmployees.forEach(e => {
    expiringTrainings += e.treinamentos.filter(t => t.status === "Vencendo" || t.status === "Vencido").length;
    expiringAsos += e.asos.filter(a => a.resultado !== "Apto").length; // simplistic
  });

  const filteredEmployees = mockEmployees.filter(e => {
    const matchesSearch = e.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.matricula.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "Todos" || e.status === statusFilter;
    const matchesAptidao = aptidaoFilter === "Todas" || e.aptidao === aptidaoFilter;
    
    return matchesSearch && matchesStatus && matchesAptidao;
  });

  const getAptidaoBadge = (aptidao: string) => {
    switch (aptidao) {
      case "Apto":
        return "bg-green-50 text-green-700 ring-green-600/20";
      case "Pendente":
        return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Bloqueado":
        return "bg-red-50 text-red-700 ring-red-600/10";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-600/10";
    }
  };

  const getAptidaoIcon = (aptidao: string) => {
    switch(aptidao) {
      case "Apto": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "Pendente": return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "Bloqueado": return <XCircle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Funcionários
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie colaboradores, documentos, treinamentos obrigatórios, EPIs e situação de aptidão.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsNewEmployeeOpen(true)}
            className="flex items-center gap-x-2 rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
          >
            <Plus className="-ml-0.5 h-5 w-5" aria-hidden="true" />
            Novo Funcionário
          </button>
        </div>
      </div>

      {/* Indicators */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-500" /> Total
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-gray-900">{totalEmployees}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-green-500" /> Ativos
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-gray-900">{activeEmployees}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" /> Aptos
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-gray-900">{aptEmployees}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-orange-500" /> Pendências
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-orange-600">{pendingEmployees}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-red-500" /> NRs Vencendo
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-red-600">{expiringTrainings}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-4 shadow-sm border border-gray-200">
          <dt className="truncate text-xs font-medium text-gray-500 flex items-center gap-2">
            <Shield className="h-4 w-4 text-red-500" /> ASOs Vencendo
          </dt>
          <dd className="mt-2 text-2xl font-semibold text-red-600">{expiringAsos}</dd>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
         <div className="border-b border-gray-200 p-4 sm:flex sm:items-center gap-4 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              placeholder="Buscar por nome ou matrícula..."
            />
          </div>
          <div className="mt-4 sm:mt-0 flex gap-2 flex-wrap">
             <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="block w-32 rounded-md border-0 py-1.5 pl-3 pr-8 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              >
                <option value="Todos">Status</option>
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
                <option value="Afastado">Afastado</option>
                <option value="Desligado">Desligado</option>
             </select>
             <select
                value={aptidaoFilter}
                onChange={e => setAptidaoFilter(e.target.value)}
                className="block w-32 rounded-md border-0 py-1.5 pl-3 pr-8 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              >
                <option value="Todas">Aptidão</option>
                <option value="Apto">Apto</option>
                <option value="Pendente">Pendente</option>
                <option value="Bloqueado">Bloqueado</option>
             </select>
            <button className="flex items-center gap-x-2 rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
              <Filter className="h-4 w-4 text-gray-400" />
              Mais Filtros
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Funcionário / Matrícula</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Cargo / Função</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Obra Atual</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Aptidão</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6"><span className="sr-only">Ações</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <img
                          className="h-10 w-10 rounded-full"
                          src={employee.fotoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.nome)}&background=0D8ABC&color=fff`}
                          alt=""
                        />
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{employee.nome}</div>
                        <div className="text-gray-500 text-xs">Matrícula: {employee.matricula}</div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <div className="font-medium text-gray-900">{employee.cargo}</div>
                    <div className="text-xs">{employee.funcao}</div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {employee.obraAtual ? employee.obraAtual : "-"}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <span className={cn(
                        "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                        employee.status === "Ativo"
                          ? "bg-green-50 text-green-700 ring-green-600/20"
                          : "bg-gray-50 text-gray-600 ring-gray-500/10",
                      )}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                     <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset uppercase", getAptidaoBadge(employee.aptidao))}>
                       {getAptidaoIcon(employee.aptidao)}
                       {employee.aptidao}
                     </span>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <div className="flex items-center justify-end gap-x-2">
                       <Link 
                          to={`/funcionarios/${employee.id}`}
                          className="text-blue-600 hover:text-blue-900 font-semibold flex items-center gap-1 text-sm border border-blue-200 px-2 py-1 rounded hover:bg-blue-50"
                        >
                          <FileText className="w-4 h-4" /> Dossiê
                        </Link>
                        <button className="text-gray-400 hover:text-gray-500">
                          <MoreVertical className="h-5 w-5" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                   <td colSpan={6} className="py-12 text-center text-sm text-gray-500">
                     Nenhum funcionário encontrado com os filtros selecionados.
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over for New Employee */}
      {isNewEmployeeOpen && (
        <div className="relative z-50">
          <div className="fixed inset-0 bg-gray-900/80 transition-opacity" onClick={() => setIsNewEmployeeOpen(false)}></div>
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                <div className="pointer-events-auto w-screen max-w-2xl transform transition-transform">
                  <form className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="bg-blue-600 px-4 py-6 sm:px-6">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold leading-6 text-white text-center">Cadastro de Funcionário</h2>
                        <button
                          type="button"
                          className="rounded-md text-blue-200 hover:text-white"
                          onClick={() => setIsNewEmployeeOpen(false)}
                        >
                          <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm text-blue-200">
                          Preencha as informações principais do novo colaborador.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex-1 px-4 py-6 sm:px-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-sm font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">Dados Pessoais</h3>
                          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                              <label className="block text-sm font-medium text-gray-700">Nome Completo</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">CPF</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">RG</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Telefone</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Data de Nascimento</label>
                              <input type="date" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-6">
                              <label className="block text-sm font-medium text-gray-700">Upload de Foto</label>
                              <div className="mt-1 flex items-center justify-center rounded-md border border-dashed border-gray-300 px-6 py-4">
                                <div className="text-center">
                                  <div className="text-sm leading-6 text-gray-600">
                                    <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-white font-semibold text-blue-600 hover:text-blue-500">
                                      <span>Enviar um arquivo</span>
                                      <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">Informações Contratuais</h3>
                          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-6">
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Matrícula</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Data de Admissão</label>
                              <input type="date" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Cargo</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Função</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">Tipo de Contrato</label>
                              <select className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                                  <option>CLT</option>
                                  <option>PJ</option>
                                  <option>Terceirizado</option>
                              </select>
                            </div>
                            <div className="sm:col-span-3">
                              <label className="block text-sm font-medium text-gray-700">CNH</label>
                              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div className="flex-shrink-0 border-t border-gray-200 px-4 py-5 sm:px-6">
                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                          onClick={() => setIsNewEmployeeOpen(false)}
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          className="inline-flex justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                          Salvar Cadastro
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
