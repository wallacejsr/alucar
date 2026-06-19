import React, { useState } from "react";
import { Plus, Search, Filter, Calendar } from "lucide-react";
import { mockServiceOrders } from "../data/mockData";
import { cn } from "../lib/utils";
import { ServiceOrder } from "../types";

export function OrdensServico() {
  const [orders] = useState<ServiceOrder[]>(mockServiceOrders);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const getStatusColor = (status: ServiceOrder["status"]) => {
    switch (status) {
      case "Aberta":
        return "bg-gray-100 text-gray-800 ring-gray-500/10";
      case "Programada":
        return "bg-blue-50 text-blue-700 ring-blue-600/20";
      case "Em execução":
        return "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
      case "Finalizada":
        return "bg-green-50 text-green-700 ring-green-600/20";
      case "Faturada":
        return "bg-purple-50 text-purple-700 ring-purple-600/20";
      case "Cancelada":
        return "bg-red-50 text-red-700 ring-red-600/10";
      default:
        return "bg-gray-50 text-gray-600 ring-gray-500/10";
    }
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Ordens de Serviço
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Acompanhamento e gestão de serviços prestados, desde a abertura até
            o faturamento.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            className="flex items-center gap-x-2 rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
          >
            <Plus className="-ml-0.5 h-5 w-5" aria-hidden="true" />
            Nova OS
          </button>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-x-4">
        <div className="flex flex-1 gap-x-4">
          <div className="relative flex-1 max-w-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              placeholder="Buscar por número da OS ou cliente..."
            />
          </div>
          <button className="flex items-center gap-x-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
            <Filter className="h-4 w-4 text-gray-400" />
            Filtros
          </button>
        </div>
      </div>

      {/* Grid view instead of table for better mobile UX and "card" feel */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="col-span-1 divide-y divide-gray-200 rounded-lg bg-white shadow border border-gray-100 flex flex-col"
          >
            <div className="flex w-full items-center justify-between space-x-6 p-6">
              <div className="flex-1 truncate">
                <div className="flex items-center space-x-3 justify-between">
                  <h3 className="truncate text-sm font-bold text-gray-900">
                    {order.numero}
                  </h3>
                  <span
                    className={cn(
                      "inline-flex flex-shrink-0 items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
                      getStatusColor(order.status),
                    )}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-gray-500 font-medium">
                  {order.cliente}
                </p>
                <p className="mt-1 truncate text-sm text-gray-400">
                  Obra: {order.obra}
                </p>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex flex-col gap-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  Data Prevista:
                </span>
                <span className="flex items-center gap-x-1">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  {order.dataPrevista}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-500">
                  Valor Estimado:
                </span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(order.valor)}
                </span>
              </div>
            </div>
            <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200">
              <div className="flex w-0 flex-1">
                <button className="relative -mr-px inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-bl-lg border border-transparent py-4 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                  Ver Detalhes
                </button>
              </div>
              {order.status !== "Faturada" && order.status !== "Finalizada" && (
                <div className="-ml-px flex w-0 flex-1">
                  <button className="relative inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-br-lg border border-transparent py-4 text-sm font-semibold text-blue-600 hover:bg-blue-50">
                    Avançar Status
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
