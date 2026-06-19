import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  MoreVertical,
  X,
  FileCheck,
  Building2,
  Users,
  AlertCircle,
  Download,
  Upload,
  BookOpen
} from "lucide-react";
import { mockFuncionarioTreinamentos, mockTreinamentosCadastrados, mockEmployees } from "../data/mockData";
import { cn } from "../lib/utils";

export function Treinamentos() {
  const [activeTab, setActiveTab] = useState("certificados");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [isNewTrainingOpen, setIsNewTrainingOpen] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveTraining = () => {
    alert("Treinamento salvo com sucesso!");
    setIsNewTrainingOpen(false);
  };

  // Indicators
  const totalTreinamentos = mockFuncionarioTreinamentos.length;
  const certificadosValidos = mockFuncionarioTreinamentos.filter(t => t.status === "Válido").length;
  const vencendo30Dias = mockFuncionarioTreinamentos.filter(t => t.status === "Vencendo").length;
  const certificadosVencidos = mockFuncionarioTreinamentos.filter(t => t.status === "Vencido").length;
  
  const funcionariosBloqueadosIds = new Set(
    mockFuncionarioTreinamentos
      .filter(t => t.status === "Vencido" || t.status === "Sem certificado")
      .map(t => t.funcionarioId)
  );
  const funcionariosBloqueados = funcionariosBloqueadosIds.size;

  const totalObrigatorios = mockFuncionarioTreinamentos.length; // Simplified
  const conformidade = totalObrigatorios > 0 ? Math.round((certificadosValidos / totalObrigatorios) * 100) : 0;

  const filteredTreinamentos = mockFuncionarioTreinamentos.filter(t => {
    const matchesSearch =
      t.funcionarioNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.treinamentoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.norma.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "Todos" ? true :
      statusFilter === "Válidos" ? t.status === "Válido" :
      statusFilter === "Vencendo" ? t.status === "Vencendo" :
      statusFilter === "Vencidos" ? t.status === "Vencido" :
      statusFilter === "Sem certificado" ? t.status === "Sem certificado" : true;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Válido": return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "Vencendo": return <Clock className="h-5 w-5 text-yellow-500" />;
      case "Vencido": return <XCircle className="h-5 w-5 text-red-500" />;
      case "Sem certificado": return <FileCheck className="h-5 w-5 text-gray-400" />;
      default: return <FileText className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Válido": return "bg-green-50 text-green-700 ring-green-600/20";
      case "Vencendo": return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Vencido": return "bg-red-50 text-red-700 ring-red-600/20";
      case "Sem certificado": return "bg-gray-50 text-gray-700 ring-gray-600/20";
      default: return "bg-gray-50 text-gray-600 ring-gray-500/10";
    }
  };

  const renderCertificados = () => (
    <div className="bg-white shadow-sm ring-1 ring-gray-300 sm:rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Funcionário</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Treinamento / Norma</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Realização</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Vencimento</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Certificado</th>
              <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredTreinamentos.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                  <div className="font-medium text-gray-900">{t.funcionarioNome}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  <div className="font-medium text-gray-800">{t.norma}</div>
                  <div className="truncate max-w-[200px]" title={t.treinamentoNome}>{t.treinamentoNome}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  {t.dataRealizacao || "-"}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  {t.dataVencimento || "-"}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap", getStatusBadge(t.status))}>
                    {getStatusIcon(t.status)}
                    <span className="ml-1.5">{t.status}</span>
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  {t.certificadoUrl ? (
                    <button className="text-blue-600 hover:text-blue-500 flex items-center gap-1">
                      <Download className="h-4 w-4" /> Baixar
                    </button>
                  ) : (
                    <span className="text-gray-400">Pendente</span>
                  )}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <button className="text-gray-400 hover:text-gray-500">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderMatriz = () => {
    // Array of unique NRs
    const nrs = Array.from(new Set(mockTreinamentosCadastrados.map(t => t.norma))).sort();
    
    // For each employee, show status in each NR cell
    // Let's take all employees to show missing ones too
    return (
      <div className="bg-white shadow-sm ring-1 ring-gray-300 sm:rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 sticky left-0 bg-gray-50 z-10">Funcionário</th>
                {nrs.map(nr => (
                  <th key={nr} scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900 border-l border-gray-200">
                    {nr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {mockEmployees.map(emp => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6 font-medium text-gray-900 sticky left-0 bg-white z-10 border-r border-gray-200">
                    {emp.nome}
                  </td>
                  {nrs.map(nr => {
                    // Find if this employee has this training
                    const record = mockFuncionarioTreinamentos.find(t => t.funcionarioId === emp.id && t.norma === nr);
                    return (
                      <td key={nr} className="whitespace-nowrap px-3 py-4 text-center border-l border-gray-200">
                        {record ? (
                          <span className={cn("inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset mx-auto w-24", getStatusBadge(record.status))}>
                            {record.status}
                          </span>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderCadastrados = () => (
    <div className="bg-white shadow-sm ring-1 ring-gray-300 sm:rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="text-base font-semibold leading-6 text-gray-900">Catálogo de Treinamentos</h3>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
          + Novo Treinamento
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Norma / Nome</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Carga Horária</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Validade Padrão</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Tipo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {mockTreinamentosCadastrados.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="py-4 pl-4 pr-3 sm:pl-6">
                  <div className="font-medium text-gray-900">{t.norma} - {t.nome}</div>
                  <div className="text-sm text-gray-500 mt-1 line-clamp-1">{t.descricao}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  {t.cargaHorariaPadrao}h
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                  {t.validadePadraoMeses} meses
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                   {t.obrigatorio ? (
                      <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">Obrigatório</span>
                   ) : (
                      <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/10">Opcional</span>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Treinamentos Obrigatórios
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie capacitações, certificados, reciclagens, validade e aptidão dos colaboradores.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsNewTrainingOpen(true)}
            className="block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Novo Treinamento
          </button>
        </div>
      </div>

      {/* Cards de Indicadores */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500">
             Total de Treinamentos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{totalTreinamentos}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500">
            Certificados Válidos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-green-600">{certificadosValidos}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500">
            Vencendo em 30 dias
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-yellow-500">{vencendo30Dias}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500">
            Certificados Vencidos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-red-600">{certificadosVencidos}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-1">
            <AlertCircle className="h-4 w-4 text-red-500" /> Func. Bloqueados
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-red-600">{funcionariosBloqueados}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500">
             Conformidade
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{conformidade}%</p>
          </dd>
        </div>
      </div>

      {/* Tabs */}
      <div>
        <div className="sm:hidden">
          <label htmlFor="tabs" className="sr-only">Selecione a aba</label>
          <select
            id="tabs"
            name="tabs"
            className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
          >
            <option value="certificados">Certificados</option>
            <option value="matriz">Matriz de Treinamentos</option>
            <option value="cadastrados">Treinamentos Cadastrados</option>
            <option value="historico">Histórico</option>
          </select>
        </div>
        <div className="hidden sm:block">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('certificados')}
                className={cn(
                  activeTab === 'certificados'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                  'group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium'
                )}
              >
                <BookOpen className={cn('-ml-0.5 mr-2 h-5 w-5', activeTab === 'certificados' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500')} aria-hidden="true" />
                Certificados
              </button>
              <button
                onClick={() => setActiveTab('matriz')}
                className={cn(
                  activeTab === 'matriz'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                  'group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium'
                )}
              >
                <Users className={cn('-ml-0.5 mr-2 h-5 w-5', activeTab === 'matriz' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500')} aria-hidden="true" />
                Matriz de Treinamentos
              </button>
              <button
                onClick={() => setActiveTab('cadastrados')}
                className={cn(
                  activeTab === 'cadastrados'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                  'group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium'
                )}
              >
                <FileText className={cn('-ml-0.5 mr-2 h-5 w-5', activeTab === 'cadastrados' ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500')} aria-hidden="true" />
                Treinamentos Cadastrados
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Conteúdo Aba Certificados */}
      {activeTab === 'certificados' && (
        <div className="space-y-6">
          {/* Filtros */}
          <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                  placeholder="Buscar por funcionário, treinamento ou norma..."
                />
              </div>
              <div className="sm:w-64 flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="block w-full rounded-md border-0 py-1.5 pl-3 pr-8 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
                >
                  <option value="Todos">Todos os status</option>
                  <option value="Válidos">Válidos</option>
                  <option value="Vencendo">Vencendo</option>
                  <option value="Vencidos">Vencidos</option>
                  <option value="Sem certificado">Sem certificado</option>
                </select>
              </div>
            </div>
          </div>
          {renderCertificados()}
        </div>
      )}

      {/* Conteúdo Aba Matriz */}
      {activeTab === 'matriz' && (
        <div className="space-y-6">
           <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">Visualização de Matriz</h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    Esta tabela permite visualizar de forma cruzada a aptidão dos funcionários em relação às Normas Regulamentadoras exigidas.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {renderMatriz()}
        </div>
      )}

      {/* Conteúdo Aba Cadastrados */}
      {activeTab === 'cadastrados' && (
        <div className="space-y-6">
          {renderCadastrados()}
        </div>
      )}

      {/* Modal Novo Treinamento */}
      {isNewTrainingOpen && (
        <div className="relative z-50">
          <div className="fixed inset-0 bg-gray-500/75 transition-opacity"></div>
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6">
                <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                  <button type="button" onClick={() => setIsNewTrainingOpen(false)} className="rounded-md bg-white text-gray-400 hover:text-gray-500">
                    <X className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="sm:flex sm:items-start w-full">
                  <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                    <h3 className="text-base font-semibold leading-6 text-gray-900">Registrar Treinamento</h3>
                    
                    <div className="mt-6">
                      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Funcionário</label>
                          <select name="funcionarioId" value={formData.funcionarioId || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                            <option value="">Selecione o funcionário</option>
                            {mockEmployees.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
                          </select>
                        </div>
                        
                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Treinamento / Norma</label>
                          <select name="treinamentoId" value={formData.treinamentoId || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                            <option value="">Selecione...</option>
                            {mockTreinamentosCadastrados.map(t => <option key={t.id} value={t.id}>{t.norma} - {t.nome}</option>)}
                          </select>
                        </div>
                        
                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Carga horária</label>
                          <input type="text" name="cargaHoraria" value={formData.cargaHoraria || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Instrutor</label>
                          <input type="text" name="instrutor" value={formData.instrutor || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>
                        
                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Empresa / Instituição</label>
                          <input type="text" name="empresaResponsavel" value={formData.empresaResponsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Data de realização</label>
                          <input type="date" name="dataRealizacao" value={formData.dataRealizacao || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2 md:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Data de vencimento</label>
                          <input type="date" name="dataVencimento" value={formData.dataVencimento || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Observações</label>
                          <textarea name="observacoes" value={formData.observacoes || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm"></textarea>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Upload do certificado (PDF, JPG, PNG)</label>
                          <input type="file" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-5 sm:ml-10 sm:mt-8 sm:flex sm:pl-4">
                  <button type="button" onClick={handleSaveTraining} className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:w-auto">
                    Salvar Treinamento
                  </button>
                  <button type="button" onClick={() => setIsNewTrainingOpen(false)} className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:ml-3 sm:mt-0 sm:w-auto">
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
