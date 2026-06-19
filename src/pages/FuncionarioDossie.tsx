import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mockEmployees } from "../data/mockData";
import { cn } from "../lib/utils";
import { 
  ArrowLeft, User, FileText, CheckCircle2, AlertTriangle, XCircle, 
  MapPin, Phone, Mail, Building2, MoreVertical, Plus, Download, 
  ShieldAlert, UserCheck, Briefcase, Calendar, History
} from "lucide-react";

const tabs = [
  { id: 'geral', name: 'Dados Gerais', icon: User },
  { id: 'documentos', name: 'Documentos', icon: FileText },
  { id: 'treinamentos', name: 'Treinamentos', icon: ShieldAlert },
  { id: 'aso', name: 'ASO', icon: UserCheck },
  { id: 'epis', name: 'EPIs', icon: Briefcase },
  { id: 'obras', name: 'Obras Vinculadas', icon: Building2 },
  { id: 'historico', name: 'Histórico', icon: History },
];

export function FuncionarioDossie() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('geral');
  
  const employee = mockEmployees.find(e => e.id === id);

  if (!employee) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <User className="h-12 w-12 text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900">Funcionário não encontrado</h2>
        <p className="text-gray-500 mt-2">O funcionário solicitado não existe ou foi removido.</p>
        <Link to="/funcionarios" className="mt-6 text-blue-600 font-semibold hover:text-blue-500 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Voltar para Funcionários
        </Link>
      </div>
    );
  }

  const getAptidaoBadgeColor = (aptidao: string) => {
    if (aptidao === 'Apto') return "bg-green-100 text-green-800 ring-green-600/20";
    if (aptidao === 'Pendente') return "bg-yellow-100 text-yellow-800 ring-yellow-600/20";
    return "bg-red-100 text-red-800 ring-red-600/20";
  };

  const getStatusBadgeColor = (status: string) => {
    if (status === 'Ativo') return 'bg-green-50 text-green-700 ring-green-600/20';
    return 'bg-gray-50 text-gray-600 ring-gray-500/10';
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <Link
          to="/funcionarios"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para funcionários
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-12 sm:-mt-10">
            <div className="h-24 w-24 rounded-full bg-white p-1 shadow-sm border border-gray-100 flex-shrink-0 flex items-center justify-center relative">
              <img
                src={employee.fotoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.nome)}&background=0D8ABC&color=fff&size=128`}
                alt={employee.nome}
                className="h-full w-full rounded-full object-cover"
              />
              <span className={cn("absolute bottom-1 right-1 block rounded-full ring-2 ring-white",
                employee.status === "Ativo" ? "h-4 w-4 bg-green-400" : "h-4 w-4 bg-gray-400"
              )}></span>
            </div>
            <div className="flex-1 pb-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{employee.nome}</h1>
                  <p className="text-sm font-medium text-gray-500 flex items-center gap-2 mt-1">
                    <span>{employee.cargo}</span>
                    <span>&bull;</span>
                    <span>Matrícula: {employee.matricula}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                   <span className={cn("inline-flex items-center rounded-md px-2.5 py-1 text-sm font-semibold ring-1 ring-inset uppercase", getStatusBadgeColor(employee.status))}>
                    {employee.status}
                   </span>
                   <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-semibold ring-1 ring-inset uppercase", getAptidaoBadgeColor(employee.aptidao))}>
                    {employee.aptidao === 'Apto' ? <CheckCircle2 className="h-4 w-4" /> : 
                     (employee.aptidao === 'Pendente' ? <AlertTriangle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />)}
                    {employee.aptidao}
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
               <ShieldAlert className="h-5 w-5 text-gray-400" />
               Conformidade
             </h3>
             <div className="flex items-center gap-4">
               <div className="flex-1">
                 <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                   <div 
                     className={cn("h-full rounded-full", employee.conformidade >= 90 ? "bg-green-500" : employee.conformidade >= 70 ? "bg-yellow-400" : "bg-red-500")} 
                     style={{ width: `${employee.conformidade}%` }}
                   ></div>
                 </div>
               </div>
               <span className={cn("font-bold text-lg", employee.conformidade >= 90 ? "text-green-600" : employee.conformidade >= 70 ? "text-yellow-600" : "text-red-600")}>
                 {employee.conformidade}%
               </span>
             </div>
             {employee.aptidao !== 'Apto' && (
                <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-md text-sm text-red-700">
                  <p className="font-medium flex items-center gap-1.5 mb-1"><AlertTriangle className="w-4 h-4" /> Restrições de Aptidão:</p>
                  <ul className="list-disc pl-5 space-y-1 mt-1 text-red-600 text-xs">
                     {employee.treinamentos.filter(t => t.status !== 'Válido').map(t => (
                       <li key={t.id}>Treinamento {t.status.toLowerCase()}: {t.treinamento}</li>
                     ))}
                     {employee.asos.filter(a => a.resultado !== 'Apto').map(a => (
                       <li key={a.id}>ASO {a.tipo}: {a.resultado}</li>
                     ))}
                  </ul>
                </div>
             )}
           </div>

           <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 space-y-4">
             <h3 className="font-semibold text-gray-900 mb-4">Contato</h3>
             <div className="flex items-center gap-3">
               <Phone className="h-5 w-5 text-gray-400 shrink-0" />
               <span className="text-sm text-gray-600">{employee.telefone}</span>
             </div>
             <div className="flex items-center gap-3">
               <Mail className="h-5 w-5 text-gray-400 shrink-0" />
               <span className="text-sm text-gray-600 break-all">{employee.email}</span>
             </div>
             <div className="flex items-start gap-3 mt-4 pt-4 border-t border-gray-100">
               <MapPin className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
               <div className="text-sm text-gray-600">
                 <p>{employee.endereco.logradouro}, {employee.endereco.numero}</p>
                 <p>{employee.endereco.bairro} - {employee.endereco.cep}</p>
                 <p className="font-medium mt-1">{employee.endereco.cidade}/{employee.endereco.estado}</p>
               </div>
             </div>
           </div>
           
           {employee.obraAtual && (
             <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
               <h3 className="font-semibold text-gray-900 mb-2">Obra Atual</h3>
               <div className="flex items-start gap-3 mt-3">
                 <Building2 className="h-5 w-5 text-blue-500 shrink-0" />
                 <div>
                   <p className="text-sm font-medium text-gray-900">{employee.obraAtual}</p>
                   <p className="text-xs text-gray-500 mt-1">Vinculado ativamente</p>
                 </div>
               </div>
             </div>
           )}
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
                <div className="space-y-8">
                   <div>
                     <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Dados Pessoais</h4>
                     <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-6">
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Nome Completo</dt>
                          <dd className="text-sm text-gray-900 mt-1">{employee.nome}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">CPF</dt>
                          <dd className="text-sm text-gray-900 mt-1">{employee.cpf}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">RG</dt>
                          <dd className="text-sm text-gray-900 mt-1">{employee.rg}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Data de Nascimento</dt>
                          <dd className="text-sm text-gray-900 mt-1">{new Date(employee.dataNascimento).toLocaleDateString('pt-BR')}</dd>
                        </div>
                        {employee.cnh && (
                          <>
                            <div>
                              <dt className="text-xs font-medium text-gray-500">CNH</dt>
                              <dd className="text-sm text-gray-900 mt-1">{employee.cnh}</dd>
                            </div>
                            <div>
                              <dt className="text-xs font-medium text-gray-500">Categoria / Validade CNH</dt>
                              <dd className="text-sm text-gray-900 mt-1">{employee.categoriaCnh} - {employee.cnhValidade ? new Date(employee.cnhValidade).toLocaleDateString('pt-BR') : ''}</dd>
                            </div>
                          </>
                        )}
                     </dl>
                   </div>
                   
                   <div className="border-t border-gray-100 pt-6">
                     <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Dados Contratuais</h4>
                     <dl className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-6">
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Matrícula</dt>
                          <dd className="text-sm text-gray-900 mt-1 font-medium">{employee.matricula}</dd>
                        </div>
                        <div className="sm:col-span-2 md:col-span-1">
                          <dt className="text-xs font-medium text-gray-500">Cargo</dt>
                          <dd className="text-sm text-gray-900 mt-1">{employee.cargo}</dd>
                        </div>
                        <div className="sm:col-span-3 md:col-span-2">
                          <dt className="text-xs font-medium text-gray-500">Função</dt>
                          <dd className="text-sm text-gray-900 mt-1">{employee.funcao}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-gray-500">Data de Admissão</dt>
                          <dd className="text-sm text-gray-900 mt-1">{new Date(employee.dataAdmissao).toLocaleDateString('pt-BR')}</dd>
                        </div>
                        <div>
                           <dt className="text-xs font-medium text-gray-500">Tipo de Contrato</dt>
                           <dd className="text-sm text-gray-900 mt-1">{employee.tipoContrato}</dd>
                        </div>
                        <div className="sm:col-span-2 md:col-span-2">
                          <dt className="text-xs font-medium text-gray-500">Status Ocupacional</dt>
                          <dd className="mt-1"><span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", getStatusBadgeColor(employee.status))}>{employee.status}</span></dd>
                        </div>
                        {employee.observacoes && (
                           <div className="sm:col-span-3 md:col-span-4">
                            <dt className="text-xs font-medium text-gray-500">Observações</dt>
                            <dd className="mt-1 text-sm text-gray-900 bg-gray-50 p-4 rounded-md border border-gray-100">
                              {employee.observacoes}
                            </dd>
                          </div>
                        )}
                     </dl>
                   </div>
                </div>
              )}

              {activeTab === 'documentos' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Documentos Anexados</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Novo Documento
                     </button>
                   </div>
                   {employee.documentos.length > 0 ? (
                     <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                       <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                           <tr>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Documento / Tipo</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Emissão</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Validade</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                             <th scope="col" className="relative py-3 pl-3 pr-4"><span className="sr-only">Ações</span></th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200 bg-white">
                           {employee.documentos.map(doc => (
                             <tr key={doc.id}>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                 <div className="font-medium text-gray-900">{doc.nome}</div>
                                 <div className="text-gray-500">{doc.tipo}</div>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{new Date(doc.dataEmissao).toLocaleDateString('pt-BR')}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{doc.dataValidade ? new Date(doc.dataValidade).toLocaleDateString('pt-BR') : '-'}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                 <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                   doc.status === 'Em dia' ? "bg-green-50 text-green-700 ring-green-600/20" :
                                   doc.status === 'Vencendo' ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20" :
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
                     <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">Nenhum documento anexado.</p>
                   )}
                </div>
              )}

              {activeTab === 'treinamentos' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Treinamentos (NRs)</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Registrar 
                     </button>
                   </div>
                   {employee.treinamentos.length > 0 ? (
                     <div className="grid grid-cols-1 gap-4">
                       {employee.treinamentos.map(treino => (
                         <div key={treino.id} className="border border-gray-200 rounded-lg p-5 shadow-sm bg-white">
                           <div className="flex justify-between items-start mb-3">
                             <div>
                               <h4 className="text-base font-semibold text-gray-900">{treino.treinamento}</h4>
                               <p className="text-sm text-gray-500 mt-1">Carga Horária: {treino.cargaHoraria} | Instrutor: {treino.instrutor}</p>
                             </div>
                             <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                   treino.status === 'Válido' ? "bg-green-50 text-green-700 ring-green-600/20" :
                                   treino.status === 'Vencendo' ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20" :
                                   "bg-red-50 text-red-700 ring-red-600/10"
                                 )}>
                                   {treino.status}
                             </span>
                           </div>
                           <div className="flex gap-6 mt-4 pt-4 border-t border-gray-100">
                             <div>
                               <p className="text-xs text-gray-500 mb-1 tracking-wide uppercase">Realização</p>
                               <p className="text-sm font-medium text-gray-900">{new Date(treino.dataRealizacao).toLocaleDateString('pt-BR')}</p>
                             </div>
                             <div>
                               <p className="text-xs text-gray-500 mb-1 tracking-wide uppercase">Vencimento</p>
                               <p className={cn("text-sm font-medium", treino.status === 'Vencido' ? "text-red-600" : "text-gray-900")}>
                                 {new Date(treino.dataVencimento).toLocaleDateString('pt-BR')}
                               </p>
                             </div>
                             <div className="ml-auto">
                               <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-3 py-1.5 rounded-md">
                                 <Download className="w-4 h-4" /> Certificado
                               </button>
                             </div>
                           </div>
                         </div>
                       ))}
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">Nenhum treinamento registrado.</p>
                   )}
                </div>
              )}

              {activeTab === 'aso' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Atestados de Saúde Ocupacional</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Novo ASO
                     </button>
                   </div>
                   {employee.asos.length > 0 ? (
                     <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                       <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                           <tr>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Tipo</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Médico / Clínica</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Emissão</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Período</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Resultado</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200 bg-white">
                           {employee.asos.map(aso => (
                             <tr key={aso.id}>
                               <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{aso.tipo}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                 <div>{aso.medicoResponsavel} CRM: {aso.crm}</div>
                                 <div className="text-xs">{aso.clinica}</div>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{new Date(aso.dataEmissao).toLocaleDateString('pt-BR')}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                  Até {new Date(aso.dataVencimento).toLocaleDateString('pt-BR')}
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                  <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                   aso.resultado === 'Apto' ? "bg-green-50 text-green-700 ring-green-600/20" :
                                   aso.resultado === 'Apto com restrições' ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20" :
                                   "bg-red-50 text-red-700 ring-red-600/10"
                                 )}>
                                   {aso.resultado}
                                 </span>
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">Nenhum ASO cadastrado.</p>
                   )}
                </div>
              )}

              {activeTab === 'epis' && (
                <div>
                   <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-medium text-gray-900">Registro de Equipamento de Proteção Individual (EPI)</h3>
                     <button className="flex items-center gap-1.5 text-sm font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-100">
                       <Plus className="h-4 w-4" /> Entregar EPI
                     </button>
                   </div>
                   {employee.epis.length > 0 ? (
                     <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                       <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                           <tr>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">EPI</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">C.A.</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Quant.</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Entrega / Validade</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Assinatura</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200 bg-white">
                           {employee.epis.map(epi => (
                             <tr key={epi.id}>
                               <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">{epi.nomeEpi}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{epi.ca}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{epi.quantidade}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                 <div>Entregue: {new Date(epi.dataEntrega).toLocaleDateString('pt-BR')}</div>
                                 <div className="text-xs mt-0.5">Válido até: {new Date(epi.validadeData).toLocaleDateString('pt-BR')}</div>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                  {epi.assinado ? (
                                    <span className="inline-flex items-center text-xs font-medium text-green-700"><CheckCircle2 className="w-4 h-4 mr-1 text-green-500" /> Assinado</span>
                                  ) : (
                                    <span className="inline-flex items-center text-xs font-medium text-yellow-700"><AlertTriangle className="w-4 h-4 mr-1 text-yellow-500" /> Pendente</span>
                                  )}
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">Nenhum EPI entregue registrado.</p>
                   )}
                </div>
              )}
              
              {activeTab === 'obras' && (
                <div>
                   <h3 className="text-lg font-medium text-gray-900 mb-6">Histórico de Obras</h3>
                   {employee.obrasVinculadas.length > 0 ? (
                     <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
                       <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                           <tr>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Obra / Cliente</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Função</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Período</th>
                             <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200 bg-white">
                           {employee.obrasVinculadas.map(ob => (
                             <tr key={ob.id}>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                 <div className="font-medium text-gray-900">{ob.obraNome}</div>
                                 <div className="text-gray-500">{ob.clienteNome}</div>
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">{ob.funcaoNaObra}</td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                                  {new Date(ob.dataInicio).toLocaleDateString('pt-BR')} até {ob.dataSaida ? new Date(ob.dataSaida).toLocaleDateString('pt-BR') : 'Atual'}
                               </td>
                               <td className="whitespace-nowrap px-4 py-3 text-sm">
                                  <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase",
                                   ob.statusParticipacao === 'Ativo' ? "bg-green-50 text-green-700 ring-green-600/20" :
                                   "bg-gray-50 text-gray-600 ring-gray-500/10"
                                 )}>
                                   {ob.statusParticipacao}
                                 </span>
                               </td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                     </div>
                   ) : (
                     <p className="text-sm text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">Nenhum histórico de obras encontrado.</p>
                   )}
                </div>
              )}

              {activeTab === 'historico' && (
                <div>
                   <h3 className="text-lg font-medium text-gray-900 mb-6">Registro de Eventos</h3>
                   <div className="flow-root">
                     <ul role="list" className="-mb-8">
                       {employee.historico.length > 0 ? employee.historico.map((event, eventIdx) => (
                         <li key={event.id}>
                           <div className="relative pb-8">
                             {eventIdx !== employee.historico.length - 1 ? (
                               <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                             ) : null}
                             <div className="relative flex space-x-3">
                               <div>
                                 <span className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center ring-8 ring-white">
                                   <History className="h-4 w-4 text-blue-500" />
                                 </span>
                               </div>
                               <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                 <div>
                                   <p className="text-sm text-gray-500 font-medium">[{event.usuario}] <span className="font-normal">{event.descricao}</span></p>
                                 </div>
                                 <div className="whitespace-nowrap text-right text-sm text-gray-500">
                                   <time dateTime={event.data}>{new Date(event.data).toLocaleDateString('pt-BR')} às {event.hora}</time>
                                 </div>
                               </div>
                             </div>
                           </div>
                         </li>
                       )) : (
                         <p className="text-sm text-gray-500 text-center py-8">Nenhum registro no histórico geral.</p>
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
