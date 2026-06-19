/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { Dashboard } from "./pages/Dashboard";
import { Frota } from "./pages/Frota";
import { OrdensServico } from "./pages/OrdensServico";
import { Funcionarios } from "./pages/Funcionarios";
import { Alertas } from "./pages/Alertas";
import { Clientes } from "./pages/Clientes";
import { ClienteDetalhes } from "./pages/ClienteDetalhes";
import { Obras } from "./pages/Obras";
import { ObraDetalhes } from "./pages/ObraDetalhes";
import { Documentos } from "./pages/Documentos";
import { Treinamentos } from "./pages/Treinamentos";
import { Configuracoes } from "./pages/Configuracoes";
import { ConfiguracoesModulos } from "./pages/ConfiguracoesModulos";
import { ConfiguracoesAparencia } from "./pages/ConfiguracoesAparencia";
import { ModuleProvider } from "./contexts/ModuleContext";
import { BrandingProvider } from "./contexts/BrandingContext";
import { ModuleGuard } from "./components/layout/ModuleGuard";

import { FuncionarioDossie } from "./pages/FuncionarioDossie";
import { Sst } from "./pages/Sst";

// Simple placeholder for pending modules
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
    <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
      <div className="h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
    <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
    <p className="mt-2 text-slate-500 max-w-sm">
      Este módulo está em desenvolvimento e estará disponível nas próximas
      atualizações do ERP.
    </p>
  </div>
);

const PlaceholderConfig = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    <p className="mt-1 text-sm text-gray-500 max-w-sm">
      As configurações deste módulo estarão disponíveis em breve.
    </p>
  </div>
);

export default function App() {
  return (
    <BrandingProvider>
      <ModuleProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppLayout />}>
            <Route
              index
              element={
                <ModuleGuard moduleKey="dashboard">
                  <Dashboard />
                </ModuleGuard>
              }
            />
            <Route
              path="frota"
              element={
                <ModuleGuard moduleKey="frota">
                  <Frota />
                </ModuleGuard>
              }
            />
            <Route
              path="os"
              element={
                <ModuleGuard moduleKey="os">
                  <OrdensServico />
                </ModuleGuard>
              }
            />
            <Route
              path="funcionarios"
              element={
                <ModuleGuard moduleKey="funcionarios">
                  <Funcionarios />
                </ModuleGuard>
              }
            />
            <Route
              path="funcionarios/:id"
              element={
                <ModuleGuard moduleKey="funcionarios">
                  <FuncionarioDossie />
                </ModuleGuard>
              }
            />

            {/* Placeholders for remaining modules */}
            <Route
              path="alertas"
              element={<ModuleGuard moduleKey="dashboard"><Alertas /></ModuleGuard>}
            />
            <Route
              path="clientes"
              element={
                <ModuleGuard moduleKey="clientes">
                  <Clientes />
                </ModuleGuard>
              }
            />
            <Route
              path="clientes/:id"
              element={
                <ModuleGuard moduleKey="clientes">
                  <ClienteDetalhes />
                </ModuleGuard>
              }
            />
            <Route
              path="obras"
              element={
                <ModuleGuard moduleKey="obras">
                  <Obras />
                </ModuleGuard>
              }
            />
            <Route
              path="obras/:id"
              element={
                <ModuleGuard moduleKey="obras">
                  <ObraDetalhes />
                </ModuleGuard>
              }
            />
            <Route
              path="sst"
              element={
                <ModuleGuard moduleKey="sst">
                  <Sst />
                </ModuleGuard>
              }
            />
            <Route
              path="documentos"
              element={
                <ModuleGuard moduleKey="documentos">
                  <Documentos />
                </ModuleGuard>
              }
            />
            <Route
              path="treinamentos"
              element={
                <ModuleGuard moduleKey="treinamentos">
                  <Treinamentos />
                </ModuleGuard>
              }
            />
            <Route
              path="manutencao"
              element={
                <ModuleGuard moduleKey="manutencao">
                  <PlaceholderPage title="Manutenção da Frota" />
                </ModuleGuard>
              }
            />
            <Route
              path="agenda"
              element={
                <ModuleGuard moduleKey="agenda">
                  <PlaceholderPage title="Agenda Operacional" />
                </ModuleGuard>
              }
            />
            <Route
              path="contratos"
              element={
                <ModuleGuard moduleKey="contratos">
                  <PlaceholderPage title="Gestão de Contratos" />
                </ModuleGuard>
              }
            />
            <Route
              path="financeiro"
              element={
                <ModuleGuard moduleKey="financeiro">
                  <PlaceholderPage title="Financeiro & Faturamento" />
                </ModuleGuard>
              }
            />
            <Route
              path="relatorios"
              element={
                <ModuleGuard moduleKey="relatorios">
                  <PlaceholderPage title="Relatórios e Dashboards Dinâmicos" />
                </ModuleGuard>
              }
            />
            <Route path="configuracoes" element={<Configuracoes />}>
              <Route index element={<Navigate to="geral" replace />} />
              <Route path="modulos" element={<ConfiguracoesModulos />} />
              <Route
                path="geral"
                element={<PlaceholderConfig title="Configurações Gerais" />}
              />
              <Route
                path="empresa"
                element={<PlaceholderConfig title="Dados da Empresa" />}
              />
              <Route
                path="usuarios"
                element={<PlaceholderConfig title="Usuários e Permissões" />}
              />
              <Route
                path="notificacoes"
                element={<PlaceholderConfig title="Central de Notificações" />}
              />
              <Route
                path="seguranca"
                element={<PlaceholderConfig title="Segurança e Acessos" />}
              />
              <Route
                path="integracoes"
                element={<PlaceholderConfig title="Integrações de API" />}
              />
              <Route
                path="aparencia"
                element={<ConfiguracoesAparencia />}
              />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </ModuleProvider>
    </BrandingProvider>
  );
}
