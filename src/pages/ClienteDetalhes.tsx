import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mockClients } from "../data/mockData";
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
  Plus
} from "lucide-react";
import { cn } from "../lib/utils";

const tabs = [
  { id: 'geral', name: 'Dados Gerais', icon: Building2 },
  { id: 'contatos', name: 'Contatos', icon: Users },
  { id: 'obras', name: 'Obras', icon: HardHat },
  { id: 'documentos', name: 'Documentos', icon: FileText },
  { id: 'historico', name: 'Histórico', icon: History },
];

export function ClienteDetalhes() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('geral');
  
  const client = mockClients.find(c => c.id === id);

  if (!client) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Building2 className="h-12 w-12 text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">Cliente não encontrado</h2>
        <p className="text-gray-500 mt-2">O cliente solicitado não existe ou foi removido.</p>
        <Link to="/clientes" className="mt-6 text-blue-600 font-semibold hover:text-blue-500">
          &larr; Voltar para Clientes
        </Link>
      </div>
    );
  }

  const getStatusBadgeColor = (status: string, pendencias: number) => {
    if (status === "Inativo" || status === "Bloqueado") return "bg-gray-100 text-gray-700 ring-gray-600/20";
    if (pendencias > 0) return "bg-orange-100 text-orange-800 ring-orange-600/20";
    return "bg-green-100 text-green-800 ring-green-600/20";
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header Profile */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-12 sm:-mt-10">
            <div className="h-24 w-24 rounded-lg bg-white p-2 shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
               <Building2 className="h-12 w-12 text-blue-600" />
            </div>
            <div className="flex-1 pb-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{client.nomeFantasia}</h1>
                  <p className="text-sm font-medium text-gray-500">{client.razaoSocial} • CNPJ: {client.cnpj}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-semibold ring-1 ring-inset", getStatusBadgeColor(client.status, client.pendencias))}>
                    {client.status === 'Inativo' || client.status === 'Bloqueado' ? <XCircle className="h-4 w-4" /> : 
                     (client.pendencias > 0 ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />)}
                    {client.pendencias > 0 ? 'Com Pendências' : client.status}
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
               Conformidade do Cliente
             </h3>
             <div className="flex items-center gap-4">
               <div className="flex-1">
                 <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                   <div 
                     className={cn("h-full rounded-full", client.conformidade >= 90 ? "bg-green-500" : client.conformidade >= 70 ? "bg-yellow-400" : "bg-red-500")} 
                     style={{ width: `${client.conformidade}%` }}
                   ></div>
                 </div>
               </div>
               <span className={cn("font-bold text-lg", client.conformidade >= 90 ? "text-green-600" : client.conformidade >= 70 ? "text-yellow-600" : "text-red-600")}>
                 {client.conformidade}%
               </span>
             </div>
             {client.pendencias > 0 && (
               <p className="mt-3 text-sm text-red-600 font-medium">Possui {client.pendencias} pendências abertas</p>
             )}
           </div>

           <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 space-y-4">
             <h3 className="font-semibold text-gray-900 mb-4">Informações de Contato</h3>
             
             <div className="flex items-start gap-3">
               <MapPin className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
               <div className="text-sm text-gray-600">
                 <p>{client.endereco.logradouro}, {client.endereco.numero}</p>
                 <p>{client.endereco.bairro} - {client.endereco.cep}</p>
                 <p>{client.endereco.cidade}/{client.endereco.estado}</p>
               </div>
             </div>

             <div className="flex items-center gap-3">
               <Phone className="h-5 w-5 text-gray-400 shrink-0" />
               <span className="text-sm text-gray-600">{client.telefone}</span>
             </div>

             <div className="flex items-center gap-3">
               <Mail className="h-5 w-5 text-gray-400 shrink-0" />
               <span className="text-sm text-gray-600">{client.email}</span>
             </div>

             {client.site && (
               <div className="flex items-center gap-3">
                 <Globe className="h-5 w-5 text-gray-400 shrink-0" />
                 <a href={`https://${client.site}`} target="_blank" rel="noreferrer" className="text-sm text-blue-600 hover:underline">{client.site}</a>
               </div>
             )}
           </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200 px-2 sm:px-6">
              <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                      'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium flex items-center gap-2'
                    )}
                  >
                    <tab.icon className={cn("h-4 w-4", activeTab === tab.id ? "text-blue-600" : "text-gray-400")} />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'geral' && (
                <div className="space-y-6">
                   <div>
                     <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Dados Cadastrais</h4>
                     <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Razão Social</dt>
                          <dd className="mt-1 text-sm text-gray-900">{client.razaoSocial}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Nome Fantasia</dt>
                          <dd className="mt-1 text-sm text-gray-900">{client.nomeFantasia}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">CNPJ</dt>
                          <dd className="mt-1 text-sm text-gray-900">{client.cnpj}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Inscrição Estadual</dt>
                          <dd className="mt-1 text-sm text-gray-900">{client.inscricaoEstadual || '-'}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Responsável Principal</dt>
                          <dd className="mt-1 text-sm text-gray-900">{client.responsavelPrincipal}</dd>
                        </div>
                     </dl>
                   </div>
                   
                   <div className="border-t border-gray-100 pt-6">
                     <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Informações do Sistema</h4>
                     <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-5 w-5 text-gray-400" />
                          <div>
                            <dt className="text-xs font-medium text-gray-500">Data de Cadastro</dt>
                            <dd className="text-sm text-gray-900">{new Date(client.dataCadastro).toLocaleDateString('pt-BR')}</dd>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                           <ClockIcon className="h-5 w-5 text-gray-400" />
                          <div>
                            <dt className="text-xs font-medium text-gray-500">Última Atualização</dt>
                            <dd className="text-sm text-gray-900">{new Date(client.ultimaAtualizacao).toLocaleDateString('pt-BR')}</dd>
                          </div>
                        </div>
                     </dl>
                   </div>
                </div>
              )}

              {activeTab === 'contatos' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Contatos Autorizados</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Novo Contato
                     </button>
                   </div>
                   {client.contatos.length > 0 ? (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       {client.contatos.map(contato => (
                         <div key={contato.id} className="border border-gray-200 rounded-lg p-4 shadow-sm">
                           <h4 className="font-semibold text-gray-900">{contato.nome}</h4>
                           <p className="text-sm text-blue-600 font-medium mb-3">{contato.cargo}</p>
                           <div className="space-y-2 text-sm text-gray-600">
                             <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {contato.telefone}</p>
                             <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {contato.email}</p>
                           </div>
                         </div>
                       ))}
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8">Nenhum contato cadastrado.</p>
                   )}
                </div>
              )}

              {activeTab === 'documentos' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Biblioteca de Documentos</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Novo Documento
                     </button>
                   </div>
                   
                   {client.documentos.length > 0 ? (
                     <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                       <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                           <tr>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Documento</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Emissão</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Validade</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                             <th scope="col" className="relative py-3 pl-3 pr-4"><span className="sr-only">Ações</span></th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200 bg-white">
                           {client.documentos.map(doc => (
                             <tr key={doc.id}>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                 <div className="font-medium text-gray-900">{doc.nome}</div>
                                 <div className="text-gray-500">{doc.tipo}</div>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{new Date(doc.dataEmissao).toLocaleDateString('pt-BR')}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{doc.dataValidade ? new Date(doc.dataValidade).toLocaleDateString('pt-BR') : '-'}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                 <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
                                   doc.status === 'Em Dia' ? "bg-green-50 text-green-700 ring-green-600/20" :
                                   doc.status === 'Próximo do Vencimento' ? "bg-orange-50 text-orange-700 ring-orange-600/20" :
                                   "bg-red-50 text-red-700 ring-red-600/10"
                                 )}>
                                   {doc.status}
                                 </span>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-right text-sm">
                                 <button className="text-gray-400 hover:text-blue-600"><Download className="h-5 w-5" /></button>
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8">Nenhum documento cadastrado.</p>
                   )}
                </div>
              )}

              {activeTab === 'historico' && (
                <div>
                   <h3 className="text-lg font-medium text-gray-900 mb-6">Histórico de Atividades</h3>
                   <div className="flow-root">
                     <ul role="list" className="-mb-8">
                       {client.historico.length > 0 ? client.historico.map((event, eventIdx) => (
                         <li key={event.id}>
                           <div className="relative pb-8">
                             {eventIdx !== client.historico.length - 1 ? (
                               <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                             ) : null}
                             <div className="relative flex space-x-3">
                               <div>
                                 <span className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white">
                                   <History className="h-4 w-4 text-gray-500" />
                                 </span>
                               </div>
                               <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                 <div>
                                   <p className="text-sm text-gray-500">{event.descricao}</p>
                                 </div>
                                 <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                   <time dateTime={event.data}>{new Date(event.data).toLocaleDateString('pt-BR')} às {event.hora}</time>
                                 </div>
                               </div>
                             </div>
                           </div>
                         </li>
                       )) : (
                         <p className="text-sm text-gray-500 text-center py-8">Nenhum registro no histórico.</p>
                       )}
                     </ul>
                   </div>
                </div>
              )}
              
              {activeTab === 'obras' && (
                 <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Obras Relacionadas</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Nova Obra
                     </button>
                   </div>
                   <p className="text-sm text-gray-500 text-center py-8">Nenhuma obra cadastrada.</p>
                 </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple clock icon component to avoid huge imports block modification above
function ClockIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
