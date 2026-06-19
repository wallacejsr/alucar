import React, { createContext, useContext, useState } from "react";
import { AppModule, ModuleKey } from "../types";

const defaultModules: AppModule[] = [
  {
    id: "1",
    key: "dashboard",
    nome: "Dashboard",
    descricao: "Painel principal e indicadores (Módulo Core)",
    ativo: true,
  },
  {
    id: "2",
    key: "funcionarios",
    nome: "Funcionários",
    descricao: "Gestão de equipe e colaboradores",
    ativo: true,
  },
  {
    id: "3",
    key: "sst",
    nome: "SST",
    descricao: "Segurança e Saúde no Trabalho",
    ativo: true,
  },
  {
    id: "4",
    key: "documentos",
    nome: "Documentos",
    descricao: "Documentos legais da empresa e alvarás",
    ativo: true,
  },
  {
    id: "5",
    key: "treinamentos",
    nome: "Treinamentos",
    descricao: "Gestão de treinamentos e NRs",
    ativo: true,
  },
  {
    id: "6",
    key: "clientes",
    nome: "Clientes",
    descricao: "Gestão de carteira de clientes",
    ativo: true,
  },
  {
    id: "7",
    key: "obras",
    nome: "Obras",
    descricao: "Gestão de obras e projetos",
    ativo: true,
  },

  {
    id: "8",
    key: "frota",
    nome: "Frota",
    descricao: "Gestão de equipamentos (Guindastes, Muncks, etc)",
    ativo: false,
  },
  {
    id: "9",
    key: "manutencao",
    nome: "Manutenção",
    descricao: "Manutenção preventiva e corretiva",
    ativo: false,
  },
  {
    id: "10",
    key: "os",
    nome: "Ordens de Serviço",
    descricao: "Gestão de ordens de serviço e execução",
    ativo: false,
  },
  {
    id: "11",
    key: "agenda",
    nome: "Agenda Operacional",
    descricao: "Agendamento de equipamentos e equipes",
    ativo: false,
  },
  {
    id: "12",
    key: "contratos",
    nome: "Contratos",
    descricao: "Gestão e faturamento de contratos",
    ativo: false,
  },
  {
    id: "13",
    key: "financeiro",
    nome: "Financeiro",
    descricao: "Contas a pagar e a receber",
    ativo: false,
  },
  {
    id: "14",
    key: "relatorios",
    nome: "Relatórios Avançados",
    descricao: "Relatórios dinâmicos e exportação de dados",
    ativo: false,
  },
];

interface ModuleContextType {
  modules: AppModule[];
  toggleModule: (key: ModuleKey) => void;
  isModuleActive: (key: ModuleKey) => boolean;
}

const ModuleContext = createContext<ModuleContextType | undefined>(undefined);

export function ModuleProvider({ children }: { children: React.ReactNode }) {
  const [modules, setModules] = useState<AppModule[]>(defaultModules);

  const toggleModule = (key: ModuleKey) => {
    // Dashboard must always be active
    if (key === "dashboard") return;

    setModules((prev) =>
      prev.map((m) => {
        if (m.key === key) {
          const newStatus = !m.ativo;
          return {
            ...m,
            ativo: newStatus,
            dataAtivacao: newStatus ? new Date().toISOString() : undefined,
          };
        }
        return m;
      }),
    );
  };

  const isModuleActive = (key: ModuleKey) => {
    return modules.find((m) => m.key === key)?.ativo ?? false;
  };

  return (
    <ModuleContext.Provider value={{ modules, toggleModule, isModuleActive }}>
      {children}
    </ModuleContext.Provider>
  );
}

export function useModules() {
  const context = useContext(ModuleContext);
  if (!context) {
    throw new Error("useModules must be used within a ModuleProvider");
  }
  return context;
}
