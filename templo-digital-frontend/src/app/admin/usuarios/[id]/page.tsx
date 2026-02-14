'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ApiClient } from '@/lib/api'; // Si tienes ApiClient, úsalo, si no, fetch directo
import { User, Mail, Calendar, DollarSign, ShoppingCart, Save, ArrowLeft, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface OrderHistory {
    id: number;
    finalPrice: number;
    status: string;
    createdAt: string; // O Date si viene parseado
    items?: any[]; // Simplificado
}

interface UserDetail {
    id: number;
    fullName: string;
    email: string;
    role: string;
    adminNotes?: string;
    createdAt?: string;
}

export default function UserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [user, setUser] = useState<UserDetail | null>(null);
    const [history, setHistory] = useState<OrderHistory[]>([]);
    const [stats, setStats] = useState({ totalSpent: 0, totalOrders: 0 });
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    useEffect(() => {
        if (params.id) {
            loadUserDetails(params.id as string);
        }
    }, [params.id]);

    const loadUserDetails = async (userId: string) => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8080/api/admin/users/${userId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data.user);
                setHistory(data.history);
                setStats({
                    totalSpent: data.totalSpent,
                    totalOrders: data.totalOrders
                });
                setNotes(data.user.adminNotes || '');
            } else {
                console.error('Error fetching user details');
            }
        } catch (error) {
            console.error('Error loading user details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveNotes = async () => {
        if (!user) return;

        try {
            setIsSaving(true);
            setSaveMessage('');
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8080/api/admin/users/${user.id}/notes`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ adminNotes: notes })
            });

            if (response.ok) {
                setSaveMessage('Notas guardadas correctamente ✨');
                setTimeout(() => setSaveMessage(''), 3000);
            } else {
                setSaveMessage('Error al guardar notas ❌');
            }
        } catch (error) {
            console.error('Error saving notes:', error);
            setSaveMessage('Error de conexión ❌');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    if (!user) {
        return <div className="text-center p-10">Usuario no encontrado</div>;
    }

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* Header / Back Button */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Expediente del Cliente</h1>
                    <p className="text-gray-500 text-sm">#{user.id} - {user.role}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Profile & Stats */}
                <div className="space-y-6">
                    {/* Profile Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                                {user.fullName ? user.fullName.charAt(0).toUpperCase() : <User className="w-10 h-10" />}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">{user.fullName || 'Sin Nombre'}</h2>
                            <div className="flex items-center text-gray-500 mt-1">
                                <Mail className="w-4 h-4 mr-2" />
                                {user.email}
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-4 space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 text-sm">Registrado:</span>
                                {/* <span className="font-medium text-sm">
                                    {user.createdAt ? format(new Date(user.createdAt), 'dd MMM yyyy', { locale: es }) : 'N/A'}
                                </span> */}
                                <span className="font-medium text-sm">N/A</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 text-sm">Categoría:</span>
                                <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-md text-xs font-semibold">
                                    {user.role}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 text-white shadow-lg">
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-amber-300" />
                            Resumen Financiero
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                                <p className="text-indigo-200 text-xs mb-1">Total Gastado</p>
                                <p className="text-2xl font-bold text-white">
                                    ${stats.totalSpent.toLocaleString('es-CO')}
                                </p>
                            </div>
                            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                                <p className="text-indigo-200 text-xs mb-1">Total Órdenes</p>
                                <p className="text-2xl font-bold text-white">{stats.totalOrders}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Center/Right Column: Notes & History */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Admin Notes CRM */}
                    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-16 -mt-16 opacity-50"></div>

                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <Save className="w-5 h-5 text-orange-500" />
                                Notas Privadas (CRM)
                            </h3>
                            {saveMessage && (
                                <span className={`text-sm ${saveMessage.includes('Error') ? 'text-red-500' : 'text-green-600'} font-medium animate-fade-in`}>
                                    {saveMessage}
                                </span>
                            )}
                        </div>

                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Escribe aquí observaciones privadas sobre este cliente... (Signo zodiacal, temas recurrentes, preferencias)"
                            className="w-full h-40 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none bg-orange-50/30 text-gray-700"
                        />

                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={handleSaveNotes}
                                disabled={isSaving}
                                className="px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isSaving ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Guardando...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Guardar Notas
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Order History */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-purple-600" />
                            Historial de Compras
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Orden</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Fecha</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Estado</th>
                                        <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Monto</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {history.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="py-8 text-center text-gray-500">
                                                No hay historial de compras
                                            </td>
                                        </tr>
                                    ) : (
                                        history.map((order) => (
                                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-3 px-4 text-sm font-medium text-gray-900">
                                                    #{order.id}
                                                </td>
                                                <td className="py-3 px-4 text-sm text-gray-500">
                                                    {order.createdAt ? format(new Date(order.createdAt), 'dd MMM yyyy', { locale: es }) : 'N/A'}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${order.status === 'PAID' ? 'bg-green-100 text-green-700' :
                                                            order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                                'bg-gray-100 text-gray-700'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-right text-sm font-medium text-gray-900">
                                                    ${order.finalPrice.toLocaleString('es-CO')}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
