export type EquipmentStatus =
  | "Disponível"
  | "Em operação"
  | "Em manutenção"
  | "Inativo";

export interface Equipment {
  id: string;
  codigoInterno: string;
  tipo: "Guindaste" | "Munck" | "Caminhão" | "Plataforma" | "Empilhadeira";
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  capacidade: string;
  status: EquipmentStatus;
  manutencaoProgramada?: string;
}

export interface FuncionarioDocument {
  id: string;
  nome: string;
  tipo: string;
  dataEmissao: string;
  dataValidade?: string;
  status: "Em dia" | "Vencendo" | "Vencido";
  arquivoUrl?: string;
}

export interface FuncionarioTraining {
  id: string;
  treinamento: string;
  dataRealizacao: string;
  dataVencimento: string;
  cargaHoraria: string;
  instrutor: string;
  certificadoUrl?: string;
  status: "Válido" | "Vencendo" | "Vencido";
}

export interface FuncionarioASO {
  id: string;
  tipo: "Admissional" | "Periódico" | "Retorno ao trabalho" | "Mudança de função" | "Demissional";
  dataEmissao: string;
  dataVencimento: string;
  medicoResponsavel: string;
  crm: string;
  clinica: string;
  resultado: "Apto" | "Inapto" | "Apto com restrições";
  arquivoUrl?: string;
}

export interface FuncionarioEPI {
  id: string;
  nomeEpi: string;
  ca: string;
  dataEntrega: string;
  quantidade: number;
  validadeData: string;
  responsavelEntrega: string;
  assinado: boolean;
  comprovanteUrl?: string;
}

export interface FuncionarioObraHistorico {
  id: string;
  obraNome: string;
  clienteNome: string;
  dataInicio: string;
  dataSaida?: string;
  funcaoNaObra: string;
  statusParticipacao: "Ativo" | "Concluído" | "Removido";
}

export interface FuncionarioHistory {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  descricao: string;
}

export interface Employee {
  id: string;
  nome: string;
  cpf: string;
  rg: string;
  dataNascimento: string;
  telefone: string;
  email: string;
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    estado: string;
  };
  matricula: string;
  cargo: string;
  funcao: string;
  dataAdmissao: string;
  status: "Ativo" | "Inativo" | "Afastado" | "Desligado";
  aptidao: "Apto" | "Pendente" | "Bloqueado";
  conformidade: number;

  cnh?: string;
  categoriaCnh?: string;
  cnhValidade?: string;
  tipoContrato: string;
  obraAtual?: string;
  observacoes?: string;
  fotoUrl?: string;

  documentos: FuncionarioDocument[];
  treinamentos: FuncionarioTraining[];
  asos: FuncionarioASO[];
  epis: FuncionarioEPI[];
  obrasVinculadas: FuncionarioObraHistorico[];
  historico: FuncionarioHistory[];
}

export interface Training {
  id: string;
  nome: string;
  dataValidade: string;
  status: "Válido" | "Vencendo" | "Vencido";
}

export type OSStatus =
  | "Aberta"
  | "Programada"
  | "Em execução"
  | "Finalizada"
  | "Faturada"
  | "Cancelada";

export interface ServiceOrder {
  id: string;
  numero: string;
  cliente: string;
  obra: string;
  equipamentoId: string;
  operadorId: string;
  dataPrevista: string;
  status: OSStatus;
  valor: number;
}

export interface ClientContact {
  id: string;
  nome: string;
  cargo: string;
  telefone: string;
  whatsapp: string;
  email: string;
  observacoes?: string;
}

export interface ClientDocument {
  id: string;
  nome: string;
  tipo: string;
  dataEmissao: string;
  dataValidade?: string;
  status: "Em Dia" | "Próximo do Vencimento" | "Vencido";
  arquivoUrl?: string;
}

export interface ClientHistory {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  descricao: string;
}

export interface ClientProject {
  id: string;
  clienteId: string;
  nome: string;
  cidade: string;
  responsavel: string;
  dataInicio: string;
  status: "Em andamento" | "Concluída" | "Paralisada";
  situacaoDocumental: "Regular" | "Irregular";
}

export interface Client {
  id: string;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  inscricaoEstadual?: string;
  telefone: string;
  email: string;
  site?: string;
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    estado: string;
    pais: string;
  };
  status: "Ativo" | "Inativo" | "Bloqueado";
  obrasAtivas: number;
  pendencias: number;
  contatos: ClientContact[];
  documentos: ClientDocument[];
  historico: ClientHistory[];
  conformidade: number;
  dataCadastro: string;
  ultimaAtualizacao: string;
  responsavelPrincipal: string;
}

export interface ObraDocument {
  id: string;
  nome: string;
  tipo: string;
  responsavel: string;
  dataEmissao: string;
  dataValidade?: string;
  status: "Em dia" | "Pendente" | "Vencendo" | "Vencido";
  arquivoUrl?: string;
}

export interface SSTPrograma {
  id: string;
  tipo: string;
  nome: string;
  responsavelTecnico: string;
  registroProfissional: string;
  dataEmissao: string;
  dataValidade: string;
  empresaResponsavel: string;
  observacoes?: string;
  status: "Em dia" | "Vencendo" | "Vencido";
  arquivoUrl?: string;
}

export interface SSTApr {
  id: string;
  obraNome: string;
  clienteNome: string;
  atividade: string;
  responsavel: string;
  data: string;
  riscos: string[];
  medidas: string[];
  funcionariosEnvolvidos: string[];
  status: "Aberta" | "Aprovada" | "Revisão necessária" | "Finalizada";
  arquivoUrl?: string;
}

export interface SSTDds {
  id: string;
  data: string;
  tema: string;
  obraNome: string;
  responsavel: string;
  participantes: string[];
  observacoes?: string;
  arquivoUrl?: string;
}

export interface SSTPermissao {
  id: string;
  tipo: "Trabalho em altura" | "Espaço confinado" | "Atividade elétrica" | "Movimentação de carga" | "Trabalho a quente" | "Outros";
  obraNome: string;
  responsavel: string;
  dataAbertura: string;
  dataEncerramento?: string;
  funcionariosEnvolvidos: string[];
  status: "Aberta" | "Em andamento" | "Finalizada" | "Cancelada";
  arquivoUrl?: string;
}

export interface SSTRisco {
  id: string;
  tipoRisco: string;
  descricao: string;
  grauRisco: "Baixo" | "Médio" | "Alto" | "Crítico";
  medidaPreventiva: string;
  epiObrigatorio: string[];
  epcObrigatorio: string[];
  observacoes?: string;
}

export interface SSTHistory {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  descricao: string;
  moduloRelacionado: string;
}

export interface ObraEmployee {
  id: string;
  funcionarioId: string;
  nome: string;
  cargo: string;
  treinamentos: string[];
  situacaoDocumental: "Regular" | "Irregular";
  statusAptidao: "Apto" | "Pendente" | "Bloqueado";
}

export interface ObraSST {
  id: string;
  tipo: string;
  data: string;
  responsavel: string;
  observacoes: string;
  arquivoUrl?: string;
}

export interface ObraHistory {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  descricao: string;
}

export interface Obra {
  id: string;
  nome: string;
  clienteId: string;
  clienteNome: string;
  responsavel: string;
  telefoneResponsavel: string;
  emailResponsavel: string;
  dataInicio: string;
  previsaoTermino?: string;
  status: "Planejada" | "Em Andamento" | "Pausada" | "Finalizada" | "Cancelada";
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    estado: string;
  };
  informacoesAdicionais: {
    tipoServico: string;
    observacoes: string;
    grauRisco: string;
    requisitosAcesso: string;
  };
  documentos: ObraDocument[];
  funcionarios: ObraEmployee[];
  sst: ObraSST[];
  historico: ObraHistory[];
  pendencias: number;
  conformidade: number;
}

export interface DocumentoLegalHistory {
  id: string;
  data: string;
  hora: string;
  usuario: string;
  descricao: string;
}

export interface DocumentoLegal {
  id: string;
  nome: string;
  categoria: string;
  tipo: string;
  vinculadoA: "Empresa" | "Cliente" | "Obra" | "Funcionário" | "Frota";
  entidadeVinculadaId?: string;
  entidadeVinculadaNome?: string;
  numeroDocumento?: string;
  orgaoEmissor?: string;
  responsavel: string;
  dataEmissao: string;
  dataValidade?: string;
  observacoes?: string;
  status: "Em dia" | "Vencendo" | "Vencido" | "Sem validade";
  arquivoUrl?: string;
  historico: DocumentoLegalHistory[];
}

export interface TreinamentoCadastrado {
  id: string;
  nome: string;
  norma: string;
  descricao: string;
  cargaHorariaPadrao: string;
  validadePadraoMeses: number;
  obrigatorio: boolean;
}

export interface FuncionarioTreinamento {
  id: string;
  funcionarioId: string;
  funcionarioNome: string;
  treinamentoId: string;
  treinamentoNome: string;
  norma: string;
  dataRealizacao: string;
  dataVencimento: string;
  cargaHoraria: string;
  instrutor: string;
  empresaResponsavel: string;
  observacoes?: string;
  status: "Válido" | "Vencendo" | "Vencido" | "Sem certificado";
  certificadoUrl?: string;
}

export interface Alert {
  id: string;
  tipo: string;
  categoria: string;
  prioridade: "Crítico" | "Alto" | "Médio" | "Informativo";
  titulo: string;
  descricao: string;
  modulo: ModuleKey;
  responsavel?: string;
  dataCriacao: string;
  dataLimite?: string;
  status: "Novo" | "Em análise" | "Resolvido" | "Ignorado";
}

export type ModuleKey =
  | "dashboard"
  | "funcionarios"
  | "sst"
  | "documentos"
  | "treinamentos"
  | "clientes"
  | "obras"
  | "frota"
  | "manutencao"
  | "os"
  | "agenda"
  | "contratos"
  | "financeiro"
  | "relatorios";

export interface AppModule {
  id: string;
  key: ModuleKey;
  nome: string;
  descricao: string;
  ativo: boolean;
  dataAtivacao?: string;
}
