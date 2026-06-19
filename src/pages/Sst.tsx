import React, { useState } from "react";
import { 
  ShieldAlert, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen, 
  Users, 
  Lock, 
  Activity, 
  History, 
  Plus, 
  Search, 
  Download,
  Filter,
  X
} from "lucide-react";
import { cn } from "../lib/utils";
import { 
  mockSSTProgramas, 
  mockSSTApr, 
  mockSSTDds, 
  mockSSTPermissoes, 
  mockSSTRiscos, 
  mockSSTHistorico, 
  mockEmployees 
} from "../data/mockData";

const tabs = [
  { id: 'programas', name: 'Programas SST', icon: FileText },
  { id: 'aso', name: 'ASO', icon: Users },
  { id: 'apr', name: 'APR', icon: AlertTriangle },
  { id: 'dds', name: 'DDS', icon: BookOpen },
  { id: 'permissoes', name: 'Permissões de Trabalho', icon: Lock },
  { id: 'riscos', name: 'Riscos e Medidas', icon: ShieldAlert },
  { id: 'historico', name: 'Histórico', icon: History },
];

export function Sst() {
  const [activeTab, setActiveTab] = useState('programas');
  const [searchTerm, setSearchTerm] = useState("");
  const [isNewRecordOpen, setIsNewRecordOpen] = useState(false);
  const [selectedRecordType, setSelectedRecordType] = useState("programa");
  const [formData, setFormData] = useState<any>({});

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveRecord = () => {
    if (selectedRecordType === 'programa' && !formData.tipoPrograma) {
      alert("Selecione o tipo de programa.");
      return;
    }
    if (selectedRecordType === 'aso' && !formData.funcionario) {
      alert("Selecione o funcionário.");
      return;
    }
    if (selectedRecordType === 'apr' && !formData.obraVinculada) {
      alert("Informe a obra vinculada.");
      return;
    }
    if (selectedRecordType === 'dds' && !formData.data) {
      alert("Informe a data do DDS.");
      return;
    }
    if (selectedRecordType === 'permissao' && !formData.tipoPermissao) {
      alert("Selecione o tipo de permissão.");
      return;
    }
    if (selectedRecordType === 'risco' && !formData.tipoRisco) {
      alert("Informe o tipo de risco.");
      return;
    }

    alert("Registro salvo com sucesso!");
    setIsNewRecordOpen(false);
    setFormData({});
    setSelectedRecordType('programa');
  };

  const renderDynamicFields = () => {
    if (selectedRecordType === 'programa') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Tipo do programa</label>
            <select name="tipoPrograma" value={formData.tipoPrograma || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>PGR</option>
              <option>GRO</option>
              <option>PCMSO</option>
              <option>LTCAT</option>
              <option>PPP</option>
              <option>Laudo Técnico</option>
              <option>Outro</option>
            </select>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Nome do documento/programa</label>
            <input type="text" name="nome" value={formData.nome || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Responsável técnico</label>
            <input type="text" name="responsavelTecnico" value={formData.responsavelTecnico || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Registro profissional</label>
            <input type="text" name="registroProfissional" value={formData.registroProfissional || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Empresa responsável</label>
            <input type="text" name="empresaResponsavel" value={formData.empresaResponsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1 hidden sm:block"></div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de emissão</label>
            <input type="date" name="dataEmissao" value={formData.dataEmissao || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de validade</label>
            <input type="date" name="dataValidade" value={formData.dataValidade || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Observações</label>
            <textarea name="observacoes" value={formData.observacoes || ''} onChange={handleFormChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Upload de arquivo PDF</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
        </div>
      );
    }
    
    if (selectedRecordType === 'aso') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Funcionário</label>
            <select name="funcionario" value={formData.funcionario || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              {mockEmployees.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Tipo de ASO</label>
            <select name="tipoAso" value={formData.tipoAso || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Admissional</option>
              <option>Periódico</option>
              <option>Retorno ao trabalho</option>
              <option>Mudança de função</option>
              <option>Demissional</option>
            </select>
          </div>
          <div className="sm:col-span-2 md:col-span-1 hidden sm:block"></div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de emissão</label>
            <input type="date" name="dataEmissao" value={formData.dataEmissao || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de vencimento</label>
            <input type="date" name="dataVencimento" value={formData.dataVencimento || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Médico responsável</label>
            <input type="text" name="medicoResponsavel" value={formData.medicoResponsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">CRM</label>
            <input type="text" name="crm" value={formData.crm || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Clínica</label>
            <input type="text" name="clinica" value={formData.clinica || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Resultado</label>
            <select name="resultado" value={formData.resultado || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Apto</option>
              <option>Inapto</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Upload do ASO em PDF</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
        </div>
      );
    }
    
    if (selectedRecordType === 'apr') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Obra vinculada</label>
            <input type="text" name="obraVinculada" value={formData.obraVinculada || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Cliente</label>
            <input type="text" name="cliente" value={formData.cliente || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Atividade</label>
            <input type="text" name="atividade" value={formData.atividade || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Responsável</label>
            <input type="text" name="responsavel" value={formData.responsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data</label>
            <input type="date" name="data" value={formData.data || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select name="status" value={formData.status || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Aberta</option>
              <option>Aprovada</option>
              <option>Revisão necessária</option>
              <option>Finalizada</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Riscos identificados</label>
            <textarea name="riscos" value={formData.riscos || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Medidas preventivas</label>
            <textarea name="medidas" value={formData.medidas || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Funcionários envolvidos</label>
            <textarea name="funcionarios" value={formData.funcionarios || ''} onChange={handleFormChange} rows={2} placeholder="Digite os nomes..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Upload de arquivo</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
        </div>
      );
    }
    
    if (selectedRecordType === 'dds') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data</label>
            <input type="date" name="data" value={formData.data || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Obra vinculada</label>
            <input type="text" name="obraVinculada" value={formData.obraVinculada || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Responsável</label>
            <input type="text" name="responsavel" value={formData.responsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Participantes</label>
            <input type="text" name="participantes" value={formData.participantes || ''} onChange={handleFormChange} placeholder="Quantidade ou nomes..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Tema</label>
            <input type="text" name="tema" value={formData.tema || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Observações</label>
            <textarea name="observacoes" value={formData.observacoes || ''} onChange={handleFormChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Upload de anexo</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
        </div>
      );
    }
    
    if (selectedRecordType === 'permissao') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Tipo de permissão</label>
            <select name="tipoPermissao" value={formData.tipoPermissao || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Trabalho em altura</option>
              <option>Espaço confinado</option>
              <option>Atividade elétrica</option>
              <option>Movimentação de carga</option>
              <option>Trabalho a quente</option>
              <option>Outro</option>
            </select>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Obra</label>
            <input type="text" name="obra" value={formData.obra || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Responsável</label>
            <input type="text" name="responsavel" value={formData.responsavel || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select name="status" value={formData.status || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Aberta</option>
              <option>Em andamento</option>
              <option>Finalizada</option>
              <option>Cancelada</option>
            </select>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de abertura</label>
            <input type="date" name="dataAbertura" value={formData.dataAbertura || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Data de encerramento</label>
            <input type="date" name="dataEncerramento" value={formData.dataEncerramento || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Funcionários envolvidos</label>
            <textarea name="funcionarios" value={formData.funcionarios || ''} onChange={handleFormChange} rows={2} placeholder="Nomes dos colaboradores..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Upload do documento PDF</label>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
        </div>
      );
    }
    
    if (selectedRecordType === 'risco') {
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Tipo de risco</label>
            <input type="text" name="tipoRisco" value={formData.tipoRisco || ''} onChange={handleFormChange} placeholder="Ex: Físico, Químico, Biológico..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Grau de risco</label>
            <select name="grauRisco" value={formData.grauRisco || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm">
              <option value="">Selecione...</option>
              <option>Baixo</option>
              <option>Médio</option>
              <option>Alto</option>
              <option>Crítico</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Descrição</label>
            <textarea name="descricao" value={formData.descricao || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Medida preventiva</label>
            <textarea name="medidaPreventiva" value={formData.medidaPreventiva || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">EPI obrigatório</label>
            <input type="text" name="epiObrigatorio" value={formData.epiObrigatorio || ''} onChange={handleFormChange} placeholder="Ex: Capacete, Luvas..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700">EPC obrigatório</label>
            <input type="text" name="epcObrigatorio" value={formData.epcObrigatorio || ''} onChange={handleFormChange} placeholder="Ex: Guarda-corpo, Corrimão..." className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Observações</label>
            <textarea name="observacoes" value={formData.observacoes || ''} onChange={handleFormChange} rows={2} className="mt-1 block w-full rounded-md border-gray-300 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm" />
          </div>
        </div>
      );
    }
    
    return null;
  };

  // Calculate indicators
  const programasAtivos = mockSSTProgramas.filter(p => p.status === 'Em dia').length;
  
  let documentosVencendo = mockSSTProgramas.filter(p => p.status === 'Vencendo').length;
  
  let pendenciasCriticas = mockSSTProgramas.filter(p => p.status === 'Vencido').length;
  
  // Aggregate ASOs from employees
  const allAsos = mockEmployees.flatMap(e => e.asos.map(a => ({...a, funcionarioNome: e.nome})));
  
  // Conformidade SST logic
  const conformidadeSST = 91; // Mocked as requested

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Em dia":
      case "Aprovada":
      case "Finalizada":
      case "Válido":
        return "bg-green-50 text-green-700 ring-green-600/20";
      case "Vencendo":
      case "Revisão necessária":
      case "Em andamento":
        return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Vencido":
      case "Aberta":
      case "Cancelada":
        return "bg-red-50 text-red-700 ring-red-600/10";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-600/10";
    }
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Segurança e Saúde do Trabalho
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie programas, documentos, registros, riscos e controles obrigatórios de SST.
          </p>
        </div>
      </div>

      {/* Indicators */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-500" /> Programas Ativos
          </dt>
          <dd className="mt-2 text-3xl font-semibold text-gray-900">{programasAtivos}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" /> Documentos Vencendo
          </dt>
          <dd className="mt-2 text-3xl font-semibold text-yellow-600">{documentosVencendo}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-500" /> Pendências Críticas
          </dt>
          <dd className="mt-2 text-3xl font-semibold text-red-600">{pendenciasCriticas}</dd>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-5 shadow-sm border border-gray-200">
          <dt className="truncate text-sm font-medium text-gray-500 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-500" /> Conformidade SST
          </dt>
          <div className="mt-2 flex items-center gap-3">
             <dd className="text-3xl font-semibold text-green-600">{conformidadeSST}%</dd>
             <div className="flex-1 max-w-[100px] h-2 bg-gray-100 rounded-full overflow-hidden">
               <div className="h-full bg-green-500 rounded-full" style={{width: `${conformidadeSST}%`}}></div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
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

        <div className="p-4 sm:p-6">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
            <div className="relative flex-1 min-w-[250px] max-w-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Buscar..."
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-x-2 rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <Filter className="h-4 w-4 text-gray-400" />
                Filtros
              </button>
              <button 
                className="flex items-center gap-x-2 rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
                onClick={() => setIsNewRecordOpen(true)}
              >
                <Plus className="h-4 w-4" />
                Novo Registro
              </button>
            </div>
          </div>

          {/* Programas SST */}
          {activeTab === 'programas' && (
            <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Documento / Programa</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Responsável Técnico</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Emissão / Validade</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                    <th scope="col" className="relative py-3 pl-3 pr-4"><span className="sr-only">Ações</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {mockSSTProgramas.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-4 text-sm">
                        <div className="font-semibold text-gray-900 flex items-center gap-2"><FileText className="w-4 h-4 text-gray-400"/> {p.tipo}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{p.nome}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                        <div className="font-medium text-gray-900">{p.responsavelTecnico}</div>
                        <div className="text-xs">{p.registroProfissional}</div>
                        <div className="text-xs">{p.empresaResponsavel}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                         <div>Emissão: {new Date(p.dataEmissao).toLocaleDateString('pt-BR')}</div>
                         <div className="mt-0.5 font-medium">Válido até: {new Date(p.dataValidade).toLocaleDateString('pt-BR')}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm">
                        <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", getStatusBadge(p.status))}>
                          {p.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right text-sm">
                         <button className="text-blue-600 hover:text-blue-900"><Download className="h-5 w-5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ASO */}
          {activeTab === 'aso' && (
            <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Funcionário</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Tipo</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Médico / Clínica</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Validade</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Resultado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {allAsos.map(aso => (
                    <tr key={aso.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">
                        {aso.funcionarioNome}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{aso.tipo}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                        <div className="font-medium text-gray-900">{aso.medicoResponsavel}</div>
                        <div className="text-xs">CRM: {aso.crm} | {aso.clinica}</div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                         Emissão: {new Date(aso.dataEmissao).toLocaleDateString('pt-BR')}<br/>
                         Válido até: {new Date(aso.dataVencimento).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm">
                        <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", aso.resultado === 'Apto' ? getStatusBadge("Em dia") : getStatusBadge("Vencido"))}>
                          {aso.resultado}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {allAsos.length === 0 && (
                     <tr>
                        <td colSpan={5} className="py-8 text-center text-sm text-gray-500">
                           Nenhum ASO registrado.
                        </td>
                     </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* APR */}
          {activeTab === 'apr' && (
             <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
             <table className="min-w-full divide-y divide-gray-200">
               <thead className="bg-gray-50">
                 <tr>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Obra / Atividade</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Responsável</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Data</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Riscos/Medidas</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 bg-white">
                 {mockSSTApr.map(apr => (
                   <tr key={apr.id} className="hover:bg-gray-50">
                     <td className="whitespace-nowrap px-4 py-4 text-sm">
                       <div className="font-semibold text-gray-900 flex items-center gap-2"><Activity className="w-4 h-4 text-gray-400"/> {apr.obraNome}</div>
                       <div className="text-gray-500 text-xs mt-0.5">{apr.atividade}</div>
                     </td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{apr.responsavel}</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{new Date(apr.data).toLocaleDateString('pt-BR')}</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                        <div className="text-xs">{apr.riscos.length} Riscos | {apr.medidas.length} Medidas</div>
                        <div className="text-xs">{apr.funcionariosEnvolvidos.length} Funcionários</div>
                     </td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm">
                       <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", getStatusBadge(apr.status))}>
                         {apr.status}
                       </span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
          )}

          {/* DDS */}
          {activeTab === 'dds' && (
             <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
             <table className="min-w-full divide-y divide-gray-200">
               <thead className="bg-gray-50">
                 <tr>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Data</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Tema / Obra</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Responsável</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Participantes</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 bg-white">
                 {mockSSTDds.map(dds => (
                   <tr key={dds.id} className="hover:bg-gray-50">
                     <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">{new Date(dds.data).toLocaleDateString('pt-BR')}</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm">
                       <div className="font-medium text-gray-900">{dds.tema}</div>
                       <div className="text-gray-500 text-xs">{dds.obraNome}</div>
                     </td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{dds.responsavel}</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{dds.participantes.length} ouvintes</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
          )}

          {/* Permissoes */}
          {activeTab === 'permissoes' && (
             <div className="overflow-x-auto ring-1 ring-gray-200 rounded-lg">
             <table className="min-w-full divide-y divide-gray-200">
               <thead className="bg-gray-50">
                 <tr>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Tipo / Obra</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Responsável</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Período</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Envolvidos</th>
                   <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 bg-white">
                 {mockSSTPermissoes.map(perm => (
                   <tr key={perm.id} className="hover:bg-gray-50">
                     <td className="whitespace-nowrap px-4 py-4 text-sm">
                       <div className="font-semibold text-gray-900 flex items-center gap-2"><Lock className="w-4 h-4 text-gray-400"/> {perm.tipo}</div>
                       <div className="text-gray-500 text-xs mt-0.5">{perm.obraNome}</div>
                     </td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{perm.responsavel}</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                        <div>Abertura: {new Date(perm.dataAbertura).toLocaleDateString('pt-BR')}</div>
                        {perm.dataEncerramento && <div>Encerramento: {new Date(perm.dataEncerramento).toLocaleDateString('pt-BR')}</div>}
                     </td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">{perm.funcionariosEnvolvidos.length} Pessoas</td>
                     <td className="whitespace-nowrap px-4 py-4 text-sm">
                       <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", getStatusBadge(perm.status))}>
                         {perm.status}
                       </span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
          )}

          {/* Riscos */}
          {activeTab === 'riscos' && (
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
               {mockSSTRiscos.map(risco => (
                 <div key={risco.id} className="border border-gray-200 rounded-lg p-5 shadow-sm bg-white">
                    <div className="flex justify-between items-start mb-3">
                      <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase", 
                         risco.grauRisco === "Baixo" ? "bg-green-50 text-green-700 ring-green-600/20" :
                         risco.grauRisco === "Médio" ? "bg-yellow-50 text-yellow-800 ring-yellow-600/20" :
                         "bg-red-50 text-red-700 ring-red-600/10"
                      )}>
                        Risco {risco.grauRisco}
                      </span>
                      <span className="text-xs font-semibold text-gray-500 capitalize">{risco.tipoRisco}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900">{risco.descricao}</h3>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-sm font-medium text-gray-700 mb-1">Medida Preventiva:</p>
                      <p className="text-sm text-gray-600">{risco.medidaPreventiva}</p>
                    </div>
                    
                    {(risco.epiObrigatorio.length > 0 || risco.epcObrigatorio.length > 0) && (
                      <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2 flex-wrap">
                        {risco.epiObrigatorio.map((epi: string) => (
                          <span key={epi} className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-blue-700 bg-blue-50 ring-1 ring-inset ring-blue-600/20">
                            EPI: {epi}
                          </span>
                        ))}
                      </div>
                    )}
                 </div>
               ))}
             </div>
          )}
          
          {/* Histórico */}
          {activeTab === 'historico' && (
            <div className="flow-root">
              <ul role="list" className="-mb-8">
                {mockSSTHistorico.map((event, eventIdx) => (
                  <li key={event.id}>
                    <div className="relative pb-8">
                      {eventIdx !== mockSSTHistorico.length - 1 ? (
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
                            <p className="text-sm text-gray-500 font-medium">[{event.moduloRelacionado}] <span className="font-normal text-gray-900">{event.descricao}</span> por <b>{event.usuario}</b></p>
                          </div>
                          <div className="whitespace-nowrap text-right text-sm text-gray-500">
                            <time dateTime={event.data}>{new Date(event.data).toLocaleDateString('pt-BR')} às {event.hora}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>

      {/* Slide-over for New Record */}
      {isNewRecordOpen && (
        <div className="relative z-50">
          <div className="fixed inset-0 bg-gray-900/80 transition-opacity" onClick={() => setIsNewRecordOpen(false)}></div>
          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                <div className="pointer-events-auto w-screen max-w-2xl transform transition-transform">
                  <form className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="bg-blue-600 px-4 py-6 sm:px-6">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold leading-6 text-white text-center">Novo Registro SST</h2>
                        <button
                          type="button"
                          className="rounded-md text-blue-200 hover:text-white"
                          onClick={() => setIsNewRecordOpen(false)}
                        >
                          <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-1">
                        <p className="text-sm text-blue-200">
                          Selecione o tipo de registro e preencha as informações obrigatórias.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex-1 px-4 py-6 sm:px-6">
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-4">Tipo de Registro</label>
                          <select 
                            value={selectedRecordType}
                            onChange={(e) => {
                              setSelectedRecordType(e.target.value);
                              setFormData({});
                            }}
                            className="block w-full rounded-md border-0 py-1.5 pl-3 pr-8 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
                          >
                            <option value="programa">Programa SST (PGR, PCMSO, etc)</option>
                            <option value="aso">Atestado de Saúde Ocupacional (ASO)</option>
                            <option value="apr">Análise Preliminar de Risco (APR)</option>
                            <option value="dds">Diálogo Diário de Segurança (DDS)</option>
                            <option value="permissao">Permissão de Trabalho</option>
                            <option value="risco">Mapeamento de Novo Risco</option>
                          </select>
                        </div>
                        
                        {renderDynamicFields()}
                      </div>
                    </div>

                    <div className="flex-shrink-0 border-t border-gray-200 px-4 py-5 sm:px-6">
                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                          onClick={() => setIsNewRecordOpen(false)}
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveRecord}
                          className="inline-flex justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                          Salvar Registro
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
