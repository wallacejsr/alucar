import React, { useState, useEffect } from "react";
import { X, Camera, Lock, Sliders, LogOut, User as UserIcon } from "lucide-react";
import { cn } from "../../lib/utils";

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "perfil" | "senha" | "preferencias";
}

export function UserProfileModal({ isOpen, onClose, initialTab = "perfil" }: UserProfileModalProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync prop with state when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("@cranesys:currentUser");
    return saved ? JSON.parse(saved) : {
      name: "Admin Master",
      email: "admin@cranesys.com",
      role: "Administrador Master",
      phone: "",
      company: "CraneSys SaaS",
      avatarUrl: null,
    };
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: ""
  });

  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem("@cranesys:preferences");
    return saved ? JSON.parse(saved) : {
      theme: "system",
      language: "pt-BR",
      appNotifications: true,
      emailNotifications: false
    };
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    localStorage.setItem("@cranesys:currentUser", JSON.stringify(currentUser));
    alert("Perfil atualizado com sucesso!");
    // You could trigger an event to update the header nav as well
    window.dispatchEvent(new Event("storage"));
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentUser({ ...currentUser, avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = () => {
    setCurrentUser({ ...currentUser, avatarUrl: null });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const savePassword = () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      alert("A nova senha e a confirmação devem ser iguais.");
      return;
    }
    if (passwords.new.length < 8) {
      alert("A nova senha deve ter no mínimo 8 caracteres.");
      return;
    }
    alert("Senha alterada com sucesso!");
    setPasswords({ current: "", new: "", confirm: "" });
  };

  const handlePrefChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setPreferences({ ...preferences, [e.target.name]: value });
  };

  const savePreferences = () => {
    localStorage.setItem("@cranesys:preferences", JSON.stringify(preferences));
    alert("Preferências salvas com sucesso!");
  };

  if (!isOpen) return null;

  return (
    <div className="relative z-[60]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-gray-500/75 transition-opacity" onClick={onClose}></div>

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-3xl flex flex-col sm:flex-row h-full max-h-[90vh]">
            
            {/* Sidebar Modal */}
            <div className="w-full sm:w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
              <div className="p-6 pb-4 border-b border-gray-200 flex justify-between items-center sm:block">
                <h2 className="text-lg font-semibold text-gray-900">Configurações da Conta</h2>
                <button type="button" onClick={onClose} className="sm:hidden text-gray-400 hover:text-gray-500">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <button 
                  onClick={() => setActiveTab("perfil")}
                  className={cn("w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md", activeTab === "perfil" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100")}
                >
                  <UserIcon className="h-5 w-5" /> Meu Perfil
                </button>
                <button 
                  onClick={() => setActiveTab("senha")}
                  className={cn("w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md", activeTab === "senha" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100")}
                >
                  <Lock className="h-5 w-5" /> Alterar Senha
                </button>
                <button 
                  onClick={() => setActiveTab("preferencias")}
                  className={cn("w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md", activeTab === "preferencias" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100")}
                >
                  <Sliders className="h-5 w-5" /> Preferências
                </button>
              </nav>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col bg-white overflow-hidden">
               <div className="hidden sm:flex p-4 justify-end border-b border-gray-200">
                 <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-500">
                   <X className="h-6 w-6" />
                 </button>
               </div>
               
               <div className="flex-1 p-6 overflow-y-auto">
                 
                 {/* ABA PERFIL */}
                 {activeTab === "perfil" && (
                   <div className="space-y-6">
                     <div>
                       <h3 className="text-lg font-medium leading-6 text-gray-900">Meu Perfil</h3>
                       <p className="mt-1 text-sm text-gray-500">Atualize suas informações pessoais e foto de perfil.</p>
                     </div>

                     <div className="flex items-center gap-6 pb-6 border-b border-gray-200">
                       <div className="relative h-24 w-24 rounded-full overflow-hidden bg-gray-100 border border-gray-300 flex items-center justify-center">
                         {currentUser.avatarUrl ? (
                           <img src={currentUser.avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
                         ) : (
                           <UserIcon className="h-12 w-12 text-gray-400" />
                         )}
                       </div>
                       <div>
                          <label htmlFor="avatar-upload" className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 cursor-pointer">
                            <Camera className="h-4 w-4" /> Alterar foto
                            <input id="avatar-upload" name="avatar-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleAvatarUpload} />
                          </label>
                          {currentUser.avatarUrl && (
                             <button type="button" onClick={removeAvatar} className="ml-3 text-sm text-red-600 hover:text-red-500 font-medium">Remover</button>
                          )}
                          <p className="mt-2 text-xs text-gray-500">JPG, PNG ou WEBP. Máx 2MB.</p>
                       </div>
                     </div>

                     <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                       <div className="sm:col-span-2">
                         <label className="block text-sm font-medium text-gray-700">Nome completo</label>
                         <input type="text" name="name" value={currentUser.name} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                       </div>

                       <div className="sm:col-span-1">
                         <label className="block text-sm font-medium text-gray-700">Telefone</label>
                         <input type="text" name="phone" value={currentUser.phone} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                       </div>

                       <div className="sm:col-span-1 border-gray-100 p-3 bg-gray-50 rounded-md">
                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">E-mail</label>
                         <div className="mt-1 text-sm text-gray-900 font-medium">{currentUser.email}</div>
                       </div>
                       
                       <div className="sm:col-span-1 border-gray-100 p-3 bg-gray-50 rounded-md">
                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Perfil de Acesso</label>
                         <div className="mt-1 text-sm text-gray-900 font-medium">{currentUser.role}</div>
                       </div>

                       <div className="sm:col-span-1 border-gray-100 p-3 bg-gray-50 rounded-md">
                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Empresa Vinculada</label>
                         <div className="mt-1 text-sm text-gray-900 font-medium">{currentUser.company}</div>
                       </div>
                     </div>

                     <div className="pt-4 flex justify-end">
                       <button type="button" onClick={saveProfile} className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                         Salvar alterações
                       </button>
                     </div>
                   </div>
                 )}

                 {/* ABA SENHA */}
                 {activeTab === "senha" && (
                   <div className="space-y-6">
                     <div>
                       <h3 className="text-lg font-medium leading-6 text-gray-900">Alterar Senha</h3>
                       <p className="mt-1 text-sm text-gray-500">Certifique-se de escolher uma senha forte e segura.</p>
                     </div>

                     <div className="space-y-4 max-w-md">
                        <div>
                         <label className="block text-sm font-medium text-gray-700">Senha atual *</label>
                         <input type="password" name="current" value={passwords.current} onChange={handlePasswordChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                       </div>
                       <div>
                         <label className="block text-sm font-medium text-gray-700">Nova senha *</label>
                         <input type="password" name="new" value={passwords.new} onChange={handlePasswordChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                         <p className="mt-1 text-xs text-gray-500">Mínimo 8 caracteres.</p>
                       </div>
                       <div>
                         <label className="block text-sm font-medium text-gray-700">Confirmar nova senha *</label>
                         <input type="password" name="confirm" value={passwords.confirm} onChange={handlePasswordChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                       </div>
                     </div>

                     <div className="pt-4">
                       <button type="button" onClick={savePassword} className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                         Atualizar senha
                       </button>
                     </div>
                   </div>
                 )}

                 {/* ABA PREFERÊNCIAS */}
                 {activeTab === "preferencias" && (
                   <div className="space-y-6">
                     <div>
                       <h3 className="text-lg font-medium leading-6 text-gray-900">Preferências</h3>
                       <p className="mt-1 text-sm text-gray-500">Gerencie configurações da sua conta e interface.</p>
                     </div>

                     <div className="space-y-6">
                       <div className="flex items-center justify-between">
                         <div>
                           <label className="text-sm font-medium leading-6 text-gray-900">Notificações no sistema</label>
                           <p className="text-sm text-gray-500">Receber alertas e notificações dentro da plataforma.</p>
                         </div>
                         <div className="ml-4 flex h-6 items-center">
                           <input type="checkbox" name="appNotifications" checked={preferences.appNotifications} onChange={handlePrefChange} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                         </div>
                       </div>

                       <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                         <div>
                           <label className="text-sm font-medium leading-6 text-gray-900">Notificações por e-mail</label>
                           <p className="text-sm text-gray-500">Receber e-mails sobre pendências e vencimentos.</p>
                         </div>
                         <div className="ml-4 flex h-6 items-center">
                           <input type="checkbox" name="emailNotifications" checked={preferences.emailNotifications} onChange={handlePrefChange} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600" />
                         </div>
                       </div>

                       <div className="pt-4 border-t border-gray-200 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Idioma</label>
                            <select name="language" value={preferences.language} onChange={handlePrefChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                              <option value="pt-BR">Português (Brasil)</option>
                              <option value="en-US">English (US)</option>
                              <option value="es">Español</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Tema</label>
                            <select name="theme" value={preferences.theme} onChange={handlePrefChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                              <option value="system">Automático (Sistema)</option>
                              <option value="light">Claro</option>
                              <option value="dark">Escuro</option>
                            </select>
                          </div>
                       </div>

                     </div>

                     <div className="pt-8">
                       <button type="button" onClick={savePreferences} className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                         Salvar preferências
                       </button>
                     </div>
                   </div>
                 )}

               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
