import React, { useState, useEffect } from "react";
import { Bell, Search, User, X, AlertTriangle, ArrowRight, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { mockAlerts } from "../../data/mockData";
import { cn } from "../../lib/utils";
import { UserProfileModal } from "./UserProfileModal";

export function Header() {
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState<"perfil" | "senha" | "preferencias">("perfil");
  
  const unreadCount = mockAlerts.filter(a => a.status === "Novo").length;
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("@cranesys:currentUser");
    return saved ? JSON.parse(saved) : {
      name: "Admin Master",
      avatarUrl: null,
    };
  });

  // Sync avatar changes in header
  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem("@cranesys:currentUser");
      if (saved) {
        setCurrentUser(JSON.parse(saved));
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const getAlertBadgeColor = (prioridade: string) => {
    switch (prioridade) {
      case "Crítico": return "bg-red-50 text-red-700 ring-red-600/10";
      case "Alto": return "bg-orange-50 text-orange-700 ring-orange-600/10";
      case "Médio": return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      default: return "bg-blue-50 text-blue-700 ring-blue-600/20";
    }
  };

  const openProfileModal = (tab: "perfil" | "senha" | "preferencias") => {
    setActiveProfileTab(tab);
    setIsProfileModalOpen(true);
    setIsProfileMenuOpen(false);
  };

  const handleLogout = () => {
    // Basic logout simulation since there's no auth currently
    setIsProfileMenuOpen(false);
    alert("Sessão encerrada com sucesso!");
    // navigate("/login");
  };

  return (
    <>
      <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
          <form className="relative flex flex-1" action="#" method="GET">
            <label htmlFor="search-field" className="sr-only">
              Buscar
            </label>
            <Search
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400"
              aria-hidden="true"
            />
            <input
              id="search-field"
              className="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
              placeholder="Buscar ordens de serviço, clientes, ou frota..."
              type="search"
              name="search"
            />
          </form>
          <div className="flex items-center gap-x-4 lg:gap-x-6">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 relative"
              onClick={() => setIsAlertsOpen(!isAlertsOpen)}
            >
              <span className="sr-only">Ver notificações</span>
              <Bell className="h-6 w-6" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Separator */}
            <div
              className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200"
              aria-hidden="true"
            />

            {/* Profile dropdown */}
            <div className="relative">
              <button
                type="button"
                className="-m-1.5 flex items-center p-1.5 gap-x-1.5"
                id="user-menu-button"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                <span className="sr-only">Open user menu</span>
                <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-gray-200">
                  {currentUser?.avatarUrl ? (
                    <img src={currentUser.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-5 w-5 text-slate-600" />
                  )}
                </div>
                <span className="hidden lg:flex lg:items-center">
                  <span
                    className="ml-2 text-sm font-semibold leading-6 text-gray-900"
                    aria-hidden="true"
                  >
                    {currentUser?.name || "Admin Master"}
                  </span>
                  <ChevronDown className="ml-1 h-4 w-4 text-gray-400" aria-hidden="true" />
                </span>
              </button>

              {/* Dropdown Menu */}
              {isProfileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
                  <div className="absolute right-0 z-50 mt-2.5 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                    <button
                      onClick={() => openProfileModal("perfil")}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
                    >
                      Meu Perfil
                    </button>
                    <button
                      onClick={() => openProfileModal("senha")}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
                    >
                      Alterar Senha
                    </button>
                    <button
                      onClick={() => openProfileModal("preferencias")}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
                    >
                      Preferências
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left font-medium"
                    >
                      Sair
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Drawer */}
      {isAlertsOpen && (
        <div className="relative z-50">
          <div className="fixed inset-0 bg-gray-900/80 transition-opacity" onClick={() => setIsAlertsOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-slate-500" />
                <h2 className="text-lg font-semibold leading-6 text-gray-900">Alertas e Pendências</h2>
              </div>
              <button
                type="button"
                className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                onClick={() => setIsAlertsOpen(false)}
              >
                <span className="sr-only">Fechar painel</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {mockAlerts.length > 0 ? (
                <div className="space-y-4">
                  {mockAlerts.slice(0, 5).map(alert => (
                    <div key={alert.id} className="p-4 rounded-lg border border-gray-100 bg-gray-50 flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <span className="text-sm font-semibold text-gray-900">{alert.titulo}</span>
                        <span className={cn("inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium ring-1 ring-inset uppercase", getAlertBadgeColor(alert.prioridade))}>
                          {alert.prioridade}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{alert.descricao}</p>
                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                        <span className="text-xs text-gray-500">{new Date(alert.dataCriacao).toLocaleDateString("pt-BR")}</span>
                        <button className="text-xs font-semibold text-blue-600 hover:text-blue-500">Visualizar</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                  <div className="rounded-full bg-slate-100 p-3 mb-3">
                    <Bell className="h-6 w-6 text-slate-400" />
                  </div>
                  <p className="text-sm text-slate-500">Você não tem novos alertas.</p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-100 bg-slate-50">
              <Link 
                to="/alertas" 
                onClick={() => setIsAlertsOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold text-sm px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600"
              >
                Ver todos os alertas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <UserProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
        initialTab={activeProfileTab} 
      />
    </>
  );
}
