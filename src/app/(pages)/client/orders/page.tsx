"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, ArrowUpDown, Grid, List, Package, DollarSign, Truck, Clock, CheckCircle, ChevronDown, X } from "lucide-react";

import { getOrders } from "@/entities/profile";
import { getClientToken } from "@/shared/auth/token";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card } from "@/shared/ui/card";
import { useT } from "@/shared/i18n/react";
import { useSidebar } from "@/shared/ui/sidebar";

type ViewMode = "grid" | "table";

export default function ClientOrdersPage() {
  const [token, setToken] = React.useState<string | null>(null);
  const [tokenReady, setTokenReady] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");
  const [sortingOpen, setSortingOpen] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<'date' | 'weight' | 'track'>('date');
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = React.useState(false);
  const [filters, setFilters] = React.useState({
    status: "",
    deliveryType: "",
    dateRange: ""
  });
  const { state, toggleSidebar } = useSidebar();
  const t = useT();

  const toggleFilters = () => {
    const newShowFilters = !showFilters;
    setShowFilters(newShowFilters);
    
    // Make sidebar compact when filters are shown, expand when hidden
    if (newShowFilters && state === "expanded") {
      toggleSidebar(); // Collapse sidebar
    } else if (!newShowFilters && state === "collapsed") {
      toggleSidebar(); // Expand sidebar
    }
  };

  const clearFilters = () => {
    setFilters({
      status: "",
      deliveryType: "",
      dateRange: ""
    });
  };

  React.useEffect(() => {
    setToken(getClientToken());
    setTokenReady(true);
  }, []);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.sort-dropdown')) {
        setSortingOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile", "orders"],
    queryFn: getOrders,
    enabled: tokenReady && Boolean(token),
  });

  // Filter and sort orders
  const filteredAndSortedRows = React.useMemo(() => {
    if (!data) return [];
    
    // Get orders array from data
    const orders = Array.isArray(data) ? data : (data as any)?.orders || (data as any)?.data || [];
    
    let filtered = [...orders];
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(order => 
        (order?.track_code || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (order?.origin || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (order?.delivery_type || "").toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply filters
    if (filters.status) {
      filtered = filtered.filter(order => 
        (order?.status || "").toLowerCase() === filters.status?.toLowerCase()
      );
    }
    
    if (filters.deliveryType) {
      filtered = filtered.filter(order => 
        (order?.delivery_type || "").toLowerCase().includes(filters.deliveryType?.toLowerCase())
      );
    }
    
    if (filters.dateRange) {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters.dateRange) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
      }
      
      filtered = filtered.filter(order => {
        const orderDate = new Date(order?.created_at || "");
        return orderDate >= filterDate;
      });
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'date':
          aValue = new Date(a?.created_at || "");
          bValue = new Date(b?.created_at || "");
          break;
        case 'weight':
          aValue = parseFloat(a?.weight || "0");
          bValue = parseFloat(b?.weight || "0");
          break;
        case 'track':
          aValue = a?.track_code || "";
          bValue = b?.track_code || "";
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    return filtered;
  }, [data, searchQuery, filters, sortBy, sortOrder]);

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
      <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
            <Package className="w-5 h-5 text-black" />
          </div>
          <div className="text-xs text-neutral-400">#{id}</div>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-400">{t.client.trackCode}:</span>
            <span className="font-medium">{track}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">{t.client.date}:</span>
            <span className="text-xs">{date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">{t.client.from}:</span>
            <span className="text-xs">{from}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">{t.client.dimensions}:</span>
            <span className="text-xs">{dimensions} Вес: {weight} кг</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">{t.client.deliveryType}:</span>
            <span className="text-xs">{deliveryType}</span>
          </div>
        </div>

        <div className="flex items-center justify-around mt-4 pt-3 border-t border-sidebar-border">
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
          <tr className="border-b border-sidebar-border">
            <th className="text-left p-3 text-neutral-400 font-medium">ID</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.trackCode}</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.date}</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.from}</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.weight}</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.deliveryType}</th>
            <th className="text-left p-3 text-neutral-400 font-medium">{t.client.actions}</th>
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
              <tr key={id} className="border-b border-sidebar-border hover:bg-sidebar/50">
                <td className="p-3 text-sm">#{id}</td>
                <td className="p-3 text-sm font-medium">{track}</td>
                <td className="p-3 text-sm text-neutral-400">{date}</td>
                <td className="p-3 text-sm text-neutral-400">{from}</td>
                <td className="p-3 text-sm text-neutral-400">{weight} кг</td>
                <td className="p-3 text-sm text-neutral-400">{deliveryType}</td>
                <td className="p-3 text-sm">
                  {track ? (
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/tracking?code=${encodeURIComponent(track)}`}>{t.client.track}</Link>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      {t.client.track}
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

  const FilterPanel = () => (
    <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6 h-fit sticky top-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">{t.common.filters}</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFilters}
          className="text-sidebar-foreground hover:bg-sidebar-accent p-1"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Статус</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="w-full bg-sidebar border-sidebar-border text-sidebar-foreground rounded px-3 py-2 text-sm"
          >
            <option value="">Все статусы</option>
            <option value="pending">Ожидает</option>
            <option value="processing">В обработке</option>
            <option value="shipped">Отправлен</option>
            <option value="delivered">Доставлен</option>
            <option value="cancelled">Отменен</option>
          </select>
        </div>
        
        <div>
          <label className="text-sm font-medium mb-2 block">Тип доставки</label>
          <select
            value={filters.deliveryType}
            onChange={(e) => setFilters(prev => ({ ...prev, deliveryType: e.target.value }))}
            className="w-full bg-sidebar border-sidebar-border text-sidebar-foreground rounded px-3 py-2 text-sm"
          >
            <option value="">Все типы</option>
            <option value="courier">Курьер</option>
            <option value="pickup">Самовывоз</option>
            <option value="post">Почта</option>
          </select>
        </div>
        
        <div>
          <label className="text-sm font-medium mb-2 block">Период</label>
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
            className="w-full bg-sidebar border-sidebar-border text-sidebar-foreground rounded px-3 py-2 text-sm"
          >
            <option value="">Все время</option>
            <option value="today">Сегодня</option>
            <option value="week">Последняя неделя</option>
            <option value="month">Последний месяц</option>
            <option value="year">Последний год</option>
          </select>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="w-full text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent"
        >
          Сбросить фильтры
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen text-sidebar-foreground">
      <div className={`${showFilters ? 'flex' : ''} ${!showFilters ? 'max-w-4xl mx-auto' : ''} p-4 gap-6`}>
        {/* Filter Panel - shown on the left when filters are active */}
        {showFilters && (
          <div className="w-80 flex-shrink-0">
            <FilterPanel />
          </div>
        )}
        
        {/* Main Content */}
        <div className={`${showFilters ? 'flex-1' : ''} ${!showFilters ? 'space-y-4' : 'space-y-4'}`}>
        {/* Search, Filters and View Toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400 z-10" />
              <Input
                placeholder={t.common.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-sidebar border-sidebar-border text-sidebar-foreground placeholder-gray-500 rounded-r-none border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black rounded-l-none border-l-0">
              {t.common.search} Q
            </Button>
          </div>
          
          <div className="flex gap-2">
            {/* Filters Button */}
            <Button 
              variant={showFilters ? "default" : "outline"} 
              size="sm" 
              className="bg-sidebar border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={toggleFilters}
            >
              <Filter className="w-4 h-4 mr-2" />
              {t.common.filters}
              {Object.keys(filters).filter(key => filters[key as keyof typeof filters]).length > 0 && (
                <span className="ml-2 bg-yellow-500 text-black text-xs px-1.5 py-0.5 rounded-full">
                  {Object.keys(filters).filter(key => filters[key as keyof typeof filters]).length}
                </span>
              )}
            </Button>
            
            {/* Sort Dropdown */}
            <div className="relative sort-dropdown">
              <Button 
                variant="outline" 
                size="sm" 
                className="bg-sidebar border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
                onClick={() => setSortingOpen(!sortingOpen)}
              >
                <ArrowUpDown className="w-4 h-4 mr-2" />
                {t.common.sorting}
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
              
              {sortingOpen && (
                <div 
                  className="absolute top-full mt-1 w-48 bg-sidebar border-sidebar-border rounded-lg shadow-lg z-50 p-4 sort-dropdown"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium text-sidebar-foreground">{t.common.sorting}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSortingOpen(false);
                      }}
                      className="text-sidebar-foreground hover:bg-sidebar-accent"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <label className="text-sm text-sidebar-foreground mb-1 block">Сортировать по</label>
                      <select 
                        className="w-full bg-sidebar border-sidebar-border text-sidebar-foreground rounded px-2 py-1 text-sm mb-2"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                      >
                        <option value="date">Дате</option>
                        <option value="weight">Весу</option>
                        <option value="track">Трек-коду</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="text-sm text-sidebar-foreground mb-1 block">Порядок</label>
                      <div className="flex gap-2">
                        <Button
                          variant={sortOrder === 'asc' ? 'default' : 'outline'}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSortOrder('asc');
                          }}
                          className={sortOrder === 'asc' ? 'bg-yellow-500 text-black' : 'text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent'}
                        >
                          А-Я
                        </Button>
                        <Button
                          variant={sortOrder === 'desc' ? 'default' : 'outline'}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSortOrder('desc');
                          }}
                          className={sortOrder === 'desc' ? 'bg-yellow-500 text-black' : 'text-sidebar-foreground border-sidebar-border hover:bg-sidebar-accent'}
                        >
                          Я-А
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-1">
              <Button
                size="sm"
                variant={viewMode === "grid" ? "default" : "outline"}
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-yellow-500 text-black" : "bg-sidebar border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === "table" ? "default" : "outline"}
                onClick={() => setViewMode("table")}
                className={viewMode === "table" ? "bg-yellow-500 text-black" : "bg-sidebar border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-sm text-neutral-400">
          {filteredAndSortedRows.length} {t.common.results}
        </div>

        {/* Content */}
        {!tokenReady ? (
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6">
          <div className="text-sm text-neutral-400">{t.common.loading}</div>
          </Card>
        ) : !token ? (
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6">
            <div className="text-sm text-neutral-400">{t.common.unauthorized}</div>
            <div className="mt-4">
              <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-black">
                <Link href="/auth">{t.common.signIn}</Link>
              </Button>
            </div>
          </Card>
        ) : isLoading ? (
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6">
          <div className="text-sm text-neutral-400">{t.common.loading}</div>
          </Card>
        ) : isError ? (
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6">
            <div className="text-sm text-neutral-400">{t.common.errorLoading}</div>
          </Card>
        ) : filteredAndSortedRows.length ? (
          viewMode === "grid" ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredAndSortedRows.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <Card className="bg-sidebar border-sidebar-border">
              <OrderTable orders={filteredAndSortedRows} />
            </Card>
          )
        ) : (
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-6">
            <div className="text-sm text-neutral-400">{t.common.noOrders}</div>
          </Card>
        )}
        </div>
      </div>
    </div>
  );
}
