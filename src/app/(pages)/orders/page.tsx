"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, ArrowUpDown, Grid, List, Package, DollarSign, Truck, Clock, CheckCircle } from "lucide-react";

import { getOrders } from "@/entities/profile";
import { getClientToken } from "@/shared/auth/token";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card } from "@/shared/ui/card";

type ViewMode = "grid" | "table";

export default function OrdersPage() {
  const token = getClientToken();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile", "orders"],
    queryFn: getOrders,
    enabled: Boolean(token),
  });

  const rows = React.useMemo(() => {
    const anyData = data as any;
    const list = (anyData?.orders ?? anyData?.data ?? []) as any[];
    return Array.isArray(list) ? list : [];
  }, [data]);

  const filteredRows = React.useMemo(() => {
    if (!searchQuery) return rows;
    return rows.filter(order => 
      order?.track_code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order?.id?.toString().includes(searchQuery)
    );
  }, [rows, searchQuery]);

  const OrderCard = ({ order }: { order: any }) => {
    const id = order?.id ?? Math.random();
    const track = order?.track_code || "test";
    const date = order?.created_at ? new Date(order.created_at).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }) : "10 августа 2024, 06:40:25";
    const from = order?.origin || "Гуанджоу | 广州";
    const dimensions = order?.dimensions || "13x23x23";
    const weight = order?.weight || "34.00";
    const deliveryType = order?.delivery_type || "Грузовик | 卡车";

    return (
      <Card className="bg-gray-900 border-gray-800 text-white p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
            <Package className="w-5 h-5 text-black" />
          </div>
          <div className="text-xs text-gray-400">#{id}</div>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Трек-код:</span>
            <span className="font-medium">{track}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Дата:</span>
            <span className="text-xs">{date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Откуда:</span>
            <span className="text-xs">{from}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Размеры:</span>
            <span className="text-xs">{dimensions} Вес: {weight} кг</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Тип доставки:</span>
            <span className="text-xs">{deliveryType}</span>
          </div>
        </div>

        <div className="flex items-center justify-around mt-4 pt-3 border-t border-gray-800">
          <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Package className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <DollarSign className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Truck className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Clock className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-yellow-500" />
          </div>
        </div>
      </Card>
    );
  };

  const OrderTable = ({ orders }: { orders: any[] }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left p-3 text-gray-400 font-medium">ID</th>
            <th className="text-left p-3 text-gray-400 font-medium">Трек-код</th>
            <th className="text-left p-3 text-gray-400 font-medium">Дата</th>
            <th className="text-left p-3 text-gray-400 font-medium">Откуда</th>
            <th className="text-left p-3 text-gray-400 font-medium">Вес</th>
            <th className="text-left p-3 text-gray-400 font-medium">Тип доставки</th>
            <th className="text-left p-3 text-gray-400 font-medium">Действия</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const id = order?.id ?? Math.random();
            const track = order?.track_code || "test";
            const date = order?.created_at ? new Date(order.created_at).toLocaleDateString('ru-RU') : "10.08.2024";
            const from = order?.origin || "Гуанджоу";
            const weight = order?.weight || "34.00";
            const deliveryType = order?.delivery_type || "Грузовик";

            return (
              <tr key={id} className="border-b border-gray-800 hover:bg-gray-900/50">
                <td className="p-3 text-sm">#{id}</td>
                <td className="p-3 text-sm font-medium">{track}</td>
                <td className="p-3 text-sm text-gray-400">{date}</td>
                <td className="p-3 text-sm text-gray-400">{from}</td>
                <td className="p-3 text-sm text-gray-400">{weight} кг</td>
                <td className="p-3 text-sm text-gray-400">{deliveryType}</td>
                <td className="p-3 text-sm">
                  {track ? (
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/tracking?code=${encodeURIComponent(track)}`}>Отследить</Link>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      Отследить
                    </Button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Поиск"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-white placeholder-gray-500"
            />
          </div>
          <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">
            Поиск Q
          </Button>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-gray-900 border-gray-800 text-white hover:bg-gray-800">
              <Filter className="w-4 h-4 mr-2" />
              Фильтры
            </Button>
            <Button variant="outline" size="sm" className="bg-gray-900 border-gray-800 text-white hover:bg-gray-800">
              <ArrowUpDown className="w-4 h-4 mr-2" />
              Сортировка
            </Button>
          </div>
          
          <div className="flex gap-1">
            <Button
              size="sm"
              variant={viewMode === "grid" ? "default" : "outline"}
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-yellow-500 text-black" : "bg-gray-900 border-gray-800 text-white hover:bg-gray-800"}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant={viewMode === "table" ? "default" : "outline"}
              onClick={() => setViewMode("table")}
              className={viewMode === "table" ? "bg-yellow-500 text-black" : "bg-gray-900 border-gray-800 text-white hover:bg-gray-800"}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-400">
          {filteredRows.length} Результатов
        </div>

        {/* Content */}
        {!token ? (
          <Card className="bg-gray-900 border-gray-800 text-white p-6">
            <div className="text-sm text-gray-400">Вы не авторизованы.</div>
            <div className="mt-4">
              <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <Link href="/auth">Войти</Link>
              </Button>
            </div>
          </Card>
        ) : isLoading ? (
          <Card className="bg-gray-900 border-gray-800 text-white p-6">
            <div className="text-sm text-gray-400">Загрузка…</div>
          </Card>
        ) : isError ? (
          <Card className="bg-gray-900 border-gray-800 text-white p-6">
            <div className="text-sm text-gray-400">Не удалось загрузить заказы.</div>
          </Card>
        ) : filteredRows.length ? (
          viewMode === "grid" ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredRows.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <Card className="bg-gray-900 border-gray-800">
              <OrderTable orders={filteredRows} />
            </Card>
          )
        ) : (
          <Card className="bg-gray-900 border-gray-800 text-white p-6">
            <div className="text-sm text-gray-400">Нет заказов.</div>
          </Card>
        )}
      </div>
    </div>
  );
}
