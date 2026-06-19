import React, { useState } from "react";
import { useBranding } from "../contexts/BrandingContext";
import { Truck, ImageUpscale, RefreshCw, Save } from "lucide-react";
import { cn } from "../lib/utils";

export function ConfiguracoesAparencia() {
  const { settings, updateSettings, resetSettings } = useBranding();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setLocalSettings((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: "sidebarLogo" | "collapsedIcon") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalSettings((prev) => ({
          ...prev,
          [field]: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (field: "sidebarLogo" | "collapsedIcon") => {
    setLocalSettings((prev) => ({ ...prev, [field]: null }));
  };

  const saveSettings = () => {
    updateSettings(localSettings);
    alert("Configurações salvas com sucesso!");
  };

  const restoreDefaults = () => {
    if(confirm("Tem certeza que deseja restaurar as configurações originais?")) {
      resetSettings();
      // Need a small timeout to let context update, or force state reset manually:
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold leading-7 text-gray-900">
          Aparência e Identidade Visual
        </h2>
        <p className="mt-1 text-sm leading-6 text-gray-500">
          Personalize a marca da plataforma, cores da sidebar e esquemas visuais básicos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Formulário */}
        <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm ring-1 ring-gray-200">
          <div>
            <label htmlFor="systemName" className="block text-sm font-medium leading-6 text-gray-900">
              Nome do Sistema
            </label>
            <div className="mt-2">
              <input
                type="text"
                name="systemName"
                id="systemName"
                value={localSettings.systemName}
                onChange={handleChange}
                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900">Logo da Sidebar</label>
            <div className="mt-2 flex items-center gap-x-3">
              {localSettings.sidebarLogo ? (
                <div className="relative">
                  <img src={localSettings.sidebarLogo} alt="Logo" className="h-10 w-auto object-contain bg-gray-100 p-1 rounded border border-gray-200" />
                  <button onClick={() => removeImage('sidebarLogo')} className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs">x</button>
                </div>
              ) : (
                <div className="h-10 w-10 flex items-center justify-center rounded bg-gray-100 border border-gray-200">
                  <ImageUpscale className="h-5 w-5 text-gray-400" />
                </div>
              )}
              <label htmlFor="sidebarLogo" className="cursor-pointer rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                Alterar
                <input id="sidebarLogo" name="sidebarLogo" type="file" className="sr-only" accept="image/*" onChange={(e) => handleImageUpload(e, 'sidebarLogo')} />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium leading-6 text-gray-900">Ícone Reduzido</label>
            <div className="mt-2 flex items-center gap-x-3">
              {localSettings.collapsedIcon ? (
                <div className="relative">
                  <img src={localSettings.collapsedIcon} alt="Ícone" className="h-8 w-8 object-contain bg-gray-100 p-1 rounded border border-gray-200" />
                  <button onClick={() => removeImage('collapsedIcon')} className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs">x</button>
                </div>
              ) : (
                <div className="h-8 w-8 flex items-center justify-center rounded bg-gray-100 border border-gray-200">
                  <ImageUpscale className="h-4 w-4 text-gray-400" />
                </div>
              )}
              <label htmlFor="collapsedIcon" className="cursor-pointer rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                Alterar
                <input id="collapsedIcon" name="collapsedIcon" type="file" className="sr-only" accept="image/*" onChange={(e) => handleImageUpload(e, 'collapsedIcon')} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="primaryColor" className="block text-sm font-medium leading-6 text-gray-900">Cor Principal</label>
              <div className="mt-2 flex items-center gap-3">
                <input type="color" name="primaryColor" id="primaryColor" value={localSettings.primaryColor} onChange={handleChange} className="h-8 w-8 rounded cursor-pointer" />
                <span className="text-sm font-mono text-gray-500">{localSettings.primaryColor}</span>
              </div>
            </div>
            <div>
              <label htmlFor="sidebarColor" className="block text-sm font-medium leading-6 text-gray-900">Fundo da Sidebar</label>
              <div className="mt-2 flex items-center gap-3">
                <input type="color" name="sidebarColor" id="sidebarColor" value={localSettings.sidebarColor} onChange={handleChange} className="h-8 w-8 rounded cursor-pointer" />
                <span className="text-sm font-mono text-gray-500">{localSettings.sidebarColor}</span>
              </div>
            </div>
            <div>
              <label htmlFor="activeMenuColor" className="block text-sm font-medium leading-6 text-gray-900">Menu Ativo</label>
              <div className="mt-2 flex items-center gap-3">
                <input type="color" name="activeMenuColor" id="activeMenuColor" value={localSettings.activeMenuColor} onChange={handleChange} className="h-8 w-8 rounded cursor-pointer" />
                <span className="text-sm font-mono text-gray-500">{localSettings.activeMenuColor}</span>
              </div>
            </div>
          </div>

          <div>
             <label htmlFor="themeMode" className="block text-sm font-medium leading-6 text-gray-900">Modo de Exibição (Em breve)</label>
             <select name="themeMode" id="themeMode" value={localSettings.themeMode} onChange={handleChange} className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6">
                <option value="light">Claro</option>
                <option value="dark">Escuro</option>
                <option value="auto">Automático</option>
             </select>
          </div>

        </div>

        {/* Pré-visualização */}
        <div>
           <h3 className="text-sm font-semibold text-gray-900 mb-4">Pré-visualização</h3>
           
           <div className="border border-gray-200 rounded-lg overflow-hidden flex shadow-lg" style={{ height: "400px" }}>
             
             {/* Sidebar Mock */}
             <div className="w-48 flex flex-col pt-4 px-3" style={{ backgroundColor: localSettings.sidebarColor }}>
                <div className="flex h-10 shrink-0 items-center justify-start gap-2 mb-6">
                  {localSettings.sidebarLogo ? (
                    <img src={localSettings.sidebarLogo} alt="Logo" className="max-h-8 max-w-[40px] object-contain" />
                  ) : (
                    <Truck className="h-6 w-6" style={{ color: localSettings.primaryColor }} />
                  )}
                  <span className="text-sm font-bold truncate text-white">
                    {localSettings.systemName}
                  </span>
                </div>
                
                <div className="space-y-1">
                   <div className="px-2 py-1.5 rounded-md text-xs font-semibold text-white flex items-center gap-2" style={{ backgroundColor: localSettings.activeMenuColor }}>
                     <div className="h-4 w-4 rounded-full opacity-70 bg-white" />
                     Item Ativo
                   </div>
                   <div className="px-2 py-1.5 rounded-md text-xs font-semibold text-gray-400 flex items-center gap-2">
                     <div className="h-4 w-4 rounded-full opacity-40 bg-gray-400" />
                     Outro Item
                   </div>
                   <div className="px-2 py-1.5 rounded-md text-xs font-semibold text-gray-400 flex items-center gap-2">
                     <div className="h-4 w-4 rounded-full opacity-40 bg-gray-400" />
                     Mais um Item
                   </div>
                </div>
             </div>

             {/* Content Mock */}
             <div className="flex-1 bg-gray-50 p-4">
                 <div className="h-8 w-24 rounded mb-6 opacity-80" style={{ backgroundColor: localSettings.primaryColor }}></div>
                 <div className="bg-white p-4 rounded shadow-sm border border-gray-100">
                    <div className="h-4 w-3/4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
                    <button className="px-3 py-1.5 rounded text-white text-xs font-medium" style={{ backgroundColor: localSettings.primaryColor }}>
                       Botão Principal
                    </button>
                 </div>
             </div>
           </div>
        </div>

      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
         <button onClick={restoreDefaults} className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
           <RefreshCw className="h-4 w-4" /> Restaurar Padrão
         </button>
         <button onClick={saveSettings} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: localSettings.primaryColor }}>
           <Save className="h-4 w-4" /> Salvar Alterações
         </button>
      </div>

    </div>
  );
}
