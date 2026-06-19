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
  AlertCircle
} from "lucide-react";
import { mockDocumentosLegais, mockEmployees, mockClients, mockObras } from "../data/mockData";
import { cn } from "../lib/utils";

export function Documentos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [isNewDocOpen, setIsNewDocOpen] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  const [formData, setFormData] = useState<any>({
    vinculadoA: "Empresa",
    categoria: "Documentos Legais da Empresa",
    tipo: "Alvará de Funcionamento",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveDocument = () => {
    alert("Documento criado com sucesso!");
    setIsNewDocOpen(false);
  };

  const hoje = new Date();

  // Indicators
  const totalDocs = mockDocumentosLegais.length;
  const docsEmDia = mockDocumentosLegais.filter(d => d.status === "Em dia").length;
  const docsVencendo = mockDocumentosLegais.filter(d => d.status === "Vencendo").length;
  const docsVencidos = mockDocumentosLegais.filter(d => d.status === "Vencido").length;
  
  const docsComValidade = mockDocumentosLegais.filter(d => d.status !== "Sem validade").length;
  const conformidade = docsComValidade > 0 ? Math.round((docsEmDia / docsComValidade) * 100) : 0;
  
  // Pending Critical (e.g., Vencido)
  const pendenciasCriticas = docsVencidos;

  const filteredDocs = mockDocumentosLegais.filter(doc => {
    const matchesSearch =
      doc.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.responsavel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doc.entidadeVinculadaNome || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "Todos" ? true :
      statusFilter === "Em dia" ? doc.status === "Em dia" :
      statusFilter === "Vencendo" ? doc.status === "Vencendo" :
      statusFilter === "Vencidos" ? doc.status === "Vencido" :
      statusFilter === "Sem validade" ? doc.status === "Sem validade" : true;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Em dia": return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "Vencendo": return <Clock className="h-5 w-5 text-yellow-500" />;
      case "Vencido": return <XCircle className="h-5 w-5 text-red-500" />;
      case "Sem validade": return <FileCheck className="h-5 w-5 text-gray-400" />;
      default: return <FileText className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Em dia": return "bg-green-50 text-green-700 ring-green-600/20";
      case "Vencendo": return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Vencido": return "bg-red-50 text-red-700 ring-red-600/20";
      case "Sem validade": return "bg-gray-50 text-gray-700 ring-gray-600/20";
      default: return "bg-gray-50 text-gray-600 ring-gray-500/10";
    }
  };

  const getCategoriaOptions = () => [
    "Documentos Legais da Empresa",
    "Certidões",
    "Licenças e Alvarás",
    "Contratos",
    "Documentos de Obras",
    "Documentos de Funcionários",
    "Documentos de Frota",
    "Outros"
  ];

  const getTipoOptions = () => [
    "Alvará de Funcionamento",
    "Alvará Sanitário",
    "AVCB",
    "Licença Ambiental",
    "Contrato Social",
    "Certidão Federal",
    "Certidão Estadual",
    "Certidão Municipal",
    "CND",
    "FGTS",
    "INSS",
    "Contrato de Prestação de Serviço",
    "Declaração de Alojamento",
    "Seguro",
    "CRLV",
    "Laudo Técnico",
    "Outro"
  ];

  const renderEntidadeSelect = () => {
    switch (formData.vinculadoA) {
      case "Cliente":
        return (
          <select name="entidadeVinculadaId" onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
            <option value="">Selecione o Cliente</option>
            {mockClients.map(c => <option key={c.id} value={c.id}>{c.nomeFantasia}</option>)}
          </select>
        );
      case "Obra":
        return (
          <select name="entidadeVinculadaId" onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
            <option value="">Selecione a Obra</option>
            {mockObras.map(o => <option key={o.id} value={o.id}>{o.nome}</option>)}
          </select>
        );
      case "Funcionário":
        return (
          <select name="entidadeVinculadaId" onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
            <option value="">Selecione o Funcionário</option>
            {mockEmployees.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
          </select>
        );
      case "Frota":
        return (
          <select name="entidadeVinculadaId" onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
            <option value="">Selecione o Equipamento</option>
            <option value="1">GD-001 - LTM 1220</option>
            <option value="2">GD-002 - AC 100</option>
          </select>
        );
      default:
        return (
          <input type="text" disabled value="Empresa Principal" className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 py-1.5 text-gray-500 shadow-sm ring-1 ring-inset ring-gray-300 sm:text-sm" />
        );
    }
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Documentos Legais
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie documentos da empresa, alvarás, certidões, licenças, contratos e arquivos obrigatórios.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-md p-1">
            <button
              onClick={() => setViewMode("table")}
              className={cn("px-3 py-1.5 text-sm font-medium rounded-md", viewMode === "table" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-900")}
            >
              Tabela
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={cn("px-3 py-1.5 text-sm font-medium rounded-md", viewMode === "cards" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-900")}
            >
              Cards
            </button>
          </div>
          <button
            type="button"
            onClick={() => setIsNewDocOpen(true)}
            className="block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Novo Documento
          </button>
        </div>
      </div>

      {/* Cards de Indicadores */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
             Total
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{totalDocs}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            Em Dia
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-green-600">{docsEmDia}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            Vencendo
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-yellow-500">{docsVencendo}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            Vencidos
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-red-600">{docsVencidos}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-500"/> Pendências Críticas
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-red-600">{pendenciasCriticas}</p>
          </dd>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
             Conformidade
          </dt>
          <dd className="mt-2 flex items-baseline">
            <p className="text-3xl font-semibold text-gray-900">{conformidade}%</p>
          </dd>
        </div>
      </div>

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
              placeholder="Buscar por nome, tipo, responsável..."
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
              <option value="Em dia">Em dia</option>
              <option value="Vencendo">Vencendo</option>
              <option value="Vencidos">Vencidos</option>
              <option value="Sem validade">Sem validade</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabela ou Cards */}
      {viewMode === "table" ? (
        <div className="bg-white shadow-sm ring-1 ring-gray-300 sm:rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Documento</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Categoria</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Tipo</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Vinculado a</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Responsável</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Validade</th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(doc.status)}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{doc.nome}</div>
                          <div className="text-sm text-gray-500">Emissão: {doc.dataEmissao}</div>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {doc.categoria}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {doc.tipo}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <div className="font-medium text-gray-800">{doc.vinculadoA}</div>
                      {doc.entidadeVinculadaNome && <div>{doc.entidadeVinculadaNome}</div>}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {doc.responsavel}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {doc.dataValidade || "-"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", getStatusBadge(doc.status))}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <button 
                        onClick={() => setSelectedDocId(doc.id)}
                        className="text-gray-400 hover:text-gray-500"
                      >
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDocs.map((doc) => (
            <div key={doc.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      {getStatusIcon(doc.status)}
                    </div>
                  </div>
                  <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", getStatusBadge(doc.status))}>
                    {doc.status}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium text-gray-900 leading-tight">{doc.nome}</h3>
                  <p className="text-sm text-gray-500 mt-1">{doc.tipo}</p>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Vinculado a:</span>
                    <span className="font-medium text-gray-900">
                      {doc.vinculadoA}
                    </span>
                  </div>
                  {doc.entidadeVinculadaNome && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Entidade:</span>
                      <span className="font-medium text-gray-900 truncate max-w-[150px]" title={doc.entidadeVinculadaNome}>
                        {doc.entidadeVinculadaNome}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Validade:</span>
                    <span className="font-medium text-gray-900">{doc.dataValidade || "Sem validade"}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex justify-end">
                 <button 
                   onClick={() => setSelectedDocId(doc.id)}
                   className="text-sm font-medium text-blue-600 hover:text-blue-500"
                 >
                   Ver detalhes
                 </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Novo Documento */}
      {isNewDocOpen && (
        <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-gray-500/75 transition-opacity"></div>

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6">
                <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                  <button
                    type="button"
                    onClick={() => setIsNewDocOpen(false)}
                    className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    <span className="sr-only">Fechar</span>
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                    <h3 className="text-base font-semibold leading-6 text-gray-900" id="modal-title">
                      Novo Documento
                    </h3>
                    
                    <div className="mt-6">
                      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Nome do documento</label>
                          <input type="text" name="nome" value={formData.nome || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>
                        
                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Categoria</label>
                          <select name="categoria" value={formData.categoria || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                            {getCategoriaOptions().map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>
                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Tipo do documento</label>
                          <select name="tipo" value={formData.tipo || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                            {getTipoOptions().map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Vinculado a</label>
                          <select name="vinculadoA" value={formData.vinculadoA || ''} onChange={(e) => {
                            setFormData({ ...formData, vinculadoA: e.target.value, entidadeVinculadaId: "" });
                          }} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
                            <option>Empresa</option>
                            <option>Cliente</option>
                            <option>Obra</option>
                            <option>Funcionário</option>
                            <option>Frota</option>
                          </select>
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Entidade vinculada</label>
                          {renderEntidadeSelect()}
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Número do documento</label>
                          <input type="text" name="numeroDocumento" value={formData.numeroDocumento || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Órgão emissor</label>
                          <input type="text" name="orgaoEmissor" value={formData.orgaoEmissor || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>
                        
                        <div className="sm:col-span-2">
                           <label className="block text-sm font-medium text-gray-700">Responsável</label>
                           <input type="text" name="responsavel" value={formData.responsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Data de emissão</label>
                          <input type="date" name="dataEmissao" value={formData.dataEmissao || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-1">
                          <label className="block text-sm font-medium text-gray-700">Data de validade</label>
                          <input type="date" name="dataValidade" value={formData.dataValidade || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Observações</label>
                          <textarea name="observacoes" value={formData.observacoes || ''} onChange={handleFormChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm"></textarea>
                        </div>
                        
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700">Upload do arquivo (PDF, JPG, PNG, DOCX, XLSX)</label>
                          <input type="file" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-5 sm:ml-10 sm:mt-8 sm:flex sm:pl-4">
                  <button
                    type="button"
                    onClick={handleSaveDocument}
                    className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:w-auto"
                  >
                    Salvar Documento
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNewDocOpen(false)}
                    className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:ml-3 sm:mt-0 sm:w-auto"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detalhes do Documento */}
      {selectedDocId && (
        <div className="relative z-50" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-gray-500/75 transition-opacity"></div>
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                <div className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="px-4 py-6 sm:px-6 bg-gray-50">
                      <div className="flex items-start justify-between">
                        <h2 className="text-lg font-semibold leading-6 text-gray-900" id="slide-over-title">Detalhes do Documento</h2>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:ring-2 focus:ring-blue-500"
                            onClick={() => setSelectedDocId(null)}
                          >
                            <span className="sr-only">Fechar painel</span>
                            <X className="h-6 w-6" />
                          </button>
                        </div>
                      </div>
                    </div>
                    {/* Fake details content */}
                    <div className="px-4 py-6 sm:px-6">
                      <dl className="space-y-6">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Nome</dt>
                          <dd className="mt-1 text-sm text-gray-900">{mockDocumentosLegais.find(d => d.id === selectedDocId)?.nome}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Status</dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", getStatusBadge(mockDocumentosLegais.find(d => d.id === selectedDocId)?.status || ''))}>
                              {mockDocumentosLegais.find(d => d.id === selectedDocId)?.status}
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Tipo / Categoria</dt>
                          <dd className="mt-1 text-sm text-gray-900">{mockDocumentosLegais.find(d => d.id === selectedDocId)?.tipo} - {mockDocumentosLegais.find(d => d.id === selectedDocId)?.categoria}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Datas</dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            Emissão: {mockDocumentosLegais.find(d => d.id === selectedDocId)?.dataEmissao} <br/>
                            Validade: {mockDocumentosLegais.find(d => d.id === selectedDocId)?.dataValidade || "Sem validade"}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Responsável</dt>
                          <dd className="mt-1 text-sm text-gray-900">{mockDocumentosLegais.find(d => d.id === selectedDocId)?.responsavel}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Vinculado a</dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            {mockDocumentosLegais.find(d => d.id === selectedDocId)?.vinculadoA}
                            {mockDocumentosLegais.find(d => d.id === selectedDocId)?.entidadeVinculadaNome && ` (${mockDocumentosLegais.find(d => d.id === selectedDocId)?.entidadeVinculadaNome})`}
                          </dd>
                        </div>
                        
                        <div className="pt-6 border-t border-gray-200">
                           <div className="flex flex-col gap-3">
                             <button className="flex w-full items-center justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
                               Visualizar / Baixar Arquivo
                             </button>
                             <button className="flex w-full items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                               Renovar Documento
                             </button>
                             <button className="flex w-full items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                               Substituir Arquivo
                             </button>
                           </div>
                        </div>

                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
