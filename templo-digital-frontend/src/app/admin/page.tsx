'use client';

import { useEffect, useState } from 'react';
import { Users, ShoppingCart, DollarSign, Star, Sparkles, TrendingUp, Calendar, Plus } from 'lucide-react';
import StatsCard from '@/components/admin/StatsCard';
import { ApiClient } from '@/lib/api';

interface DashboardStats {
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
    pendingTestimonials: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadDashboardStats();
    }, []);

    const loadDashboardStats = async () => {
        try {
            setIsLoading(true);
            const api = new ApiClient('http://localhost:8080');
            const data = await api.adminGetDashboardStats();
            setStats(data);
        } catch (err) {
            console.error('Error loading dashboard stats:', err);
            setError('Error al cargar estadísticas');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-64 sm:h-96">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200"></div>
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600 absolute top-0"></div>
                </div>
                <p className="mt-4 text-gray-600 font-medium">Cargando dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-xl p-6">
                <p className="text-red-700 font-medium">❌ {error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 sm:space-y-8 pb-6">
            {/* Welcome Banner - Mobile optimized */}
            <div id="welcome-banner" className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white shadow-2xl">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-amber-300 animate-pulse" />
                        <h2 className="text-2xl sm:text-3xl font-bold">¡Bienvenida al Panel Admin!</h2>
                    </div>
                    <p className="text-purple-100 text-sm sm:text-base max-w-2xl">
                        Gestiona tu negocio espiritual: citas, servicios, testimonios y más desde un solo lugar
                    </p>
                </div>
            </div>

            {/* Stats Grid - Responsive */}
            <div id="stats-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <StatsCard
                    title="Usuarios Totales"
                    value={stats?.totalUsers || 0}
                    icon={Users}
                    trend={null} // Changed from hardcoded 12 to N/A
                    color="purple"
                />

                <StatsCard
                    title="Órdenes Completadas"
                    value={stats?.totalOrders || 0}
                    icon={ShoppingCart}
                    trend={null} // Changed from hardcoded 8 to N/A
                    color="indigo"
                />

                <StatsCard
                    title="Ingresos Totales"
                    value={`$${(stats?.totalRevenue || 0).toLocaleString('es-CO')}`}
                    icon={DollarSign}
                    trend={null} // Changed from hardcoded 23 to N/A
                    color="green"
                />

                <StatsCard
                    title="Testimonios Pendientes"
                    value={stats?.pendingTestimonials || 0}
                    icon={Star}
                    color="amber"
                />
            </div>

            {/* Quick Actions - Mobile optimized */}
            <div id="quick-actions" className="bg-white rounded-2xl shadow-sm border-2 border-gray-100 p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                    Acciones Rápidas
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {/* Action Card 1 */}
                    <a
                        href="/admin/servicios"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-purple-200 hover:border-purple-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-purple-50 hover:to-purple-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Plus className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Crear Servicio</p>
                            <p className="text-sm text-gray-600 truncate">Agregar nuevo servicio</p>
                        </div>
                    </a>

                    {/* Action Card 2 */}
                    <a
                        href="/admin/testimonios"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-amber-200 hover:border-amber-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-amber-50 hover:to-amber-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Star className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Moderar Testimonios</p>
                            <p className="text-sm text-gray-600 truncate">Revisar pendientes</p>
                        </div>
                    </a>

                    {/* Action Card 3 */}
                    <a
                        href="/admin/cupones"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-emerald-200 hover:border-emerald-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-emerald-50 hover:to-emerald-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <DollarSign className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Crear Cupón</p>
                            <p className="text-sm text-gray-600 truncate">Nuevo descuento</p>
                        </div>
                    </a>

                    {/* Action Card 4 - New */}
                    <a
                        href="/admin/citas"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-indigo-200 hover:border-indigo-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-indigo-50 hover:to-indigo-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Calendar className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Ver Citas</p>
                            <p className="text-sm text-gray-600 truncate">Calendario completo</p>
                        </div>
                    </a>

                    {/* Action Card 5 - New */}
                    <a
                        href="/admin/recursos"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-rose-200 hover:border-rose-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-rose-50 hover:to-rose-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Plus className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Subir Recursos</p>
                            <p className="text-sm text-gray-600 truncate">Archivos para clientes</p>
                        </div>
                    </a>

                    {/* Action Card 6 - CRM Users */}
                    <a
                        href="/admin/usuarios"
                        className="group relative overflow-hidden flex items-center gap-4 p-4 sm:p-5 rounded-xl border-2 border-blue-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-blue-50 hover:to-blue-100"
                    >
                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                            <Users className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 text-base sm:text-lg truncate">Gestionar Usuarios</p>
                            <p className="text-sm text-gray-600 truncate">Ver expedientes</p>
                        </div>
                    </a>
                </div>
            </div>

            {/* Help Section - Mobile friendly */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-purple-200 rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                            ¿Necesitas ayuda?
                        </h3>
                        <p className="text-gray-600 text-sm sm:text-base">
                            Explora las diferentes secciones del panel para gestionar tu negocio místico.
                            Usa el botón de "Ayuda" en la parte superior para una guía guiada.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
