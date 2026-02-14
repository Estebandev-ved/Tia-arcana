'use client';

import { Calendar as CalendarIcon, Clock, User, Mail, DollarSign, ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Appointment {
    id: number;
    clientName: string;
    clientEmail: string;
    scheduledTime: string;
    service: {
        commercialName: string;
        price: number;
    };
    finalPrice: number;
    status: string;
    sessionRecorded: boolean;
}

export default function CitasAdmin() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/api/admin/appointments', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Error al cargar las citas');
            }

            const data = await response.json();
            setAppointments(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('es-CO', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status: string) => {
        const configs = {
            PENDING: { color: 'bg-yellow-100 text-yellow-800 border-yellow-300', icon: AlertCircle, label: 'Pendiente' },
            PAID: { color: 'bg-green-100 text-green-800 border-green-300', icon: CheckCircle, label: 'Pagado' },
            CANCELLED: { color: 'bg-red-100 text-red-800 border-red-300', icon: XCircle, label: 'Cancelado' }
        };
        return configs[status as keyof typeof configs] || configs.PENDING;
    };

    // Calendar functions
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        // Add actual days
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const getAppointmentsForDate = (date: Date | null) => {
        if (!date) return [];
        return appointments.filter(apt => {
            const aptDate = new Date(apt.scheduledTime);
            return aptDate.toDateString() === date.toDateString();
        });
    };

    const hasAppointmentOnDate = (date: Date | null) => {
        if (!date) return false;
        return getAppointmentsForDate(date).length > 0;
    };

    const getPaidAppointmentsCount = (date: Date | null) => {
        if (!date) return 0;
        return getAppointmentsForDate(date).filter(apt => apt.status === 'PAID').length;
    };

    const changeMonth = (increment: number) => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + increment, 1));
    };

    const monthYear = currentMonth.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' });
    const days = getDaysInMonth(currentMonth);
    const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    const filteredAppointments = selectedDate
        ? getAppointmentsForDate(selectedDate)
        : appointments;

    const stats = {
        total: appointments.length,
        paid: appointments.filter(a => a.status === 'PAID').length,
        pending: appointments.filter(a => a.status === 'PENDING').length,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Calendario de Citas</h2>
                <p className="text-gray-600 mt-1">
                    Gestiona tus citas y visualiza fechas ocupadas
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Citas</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                        <CalendarIcon className="w-8 h-8 text-purple-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-green-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Pagadas</p>
                            <p className="text-2xl font-bold text-green-600">{stats.paid}</p>
                        </div>
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-yellow-200 p-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Pendientes</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                        </div>
                        <AlertCircle className="w-8 h-8 text-yellow-600" />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                    <p className="text-gray-600 mt-4">Cargando citas...</p>
                </div>
            ) : error ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800">❌ {error}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Calendar */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 capitalize">{monthYear}</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => changeMonth(-1)}
                                    className="p-2 hover:bg-gray-100 rounded-md transition"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => changeMonth(1)}
                                    className="p-2 hover:bg-gray-100 rounded-md transition"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Week days header */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {weekDays.map(day => (
                                <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {days.map((date, index) => {
                                const hasAppointment = hasAppointmentOnDate(date);
                                const paidCount = getPaidAppointmentsCount(date);
                                const totalCount = getAppointmentsForDate(date).length;
                                const isSelected = selectedDate?.toDateString() === date?.toDateString();
                                const isToday = date?.toDateString() === new Date().toDateString();

                                return (
                                    <button
                                        key={index}
                                        onClick={() => date && setSelectedDate(date)}
                                        disabled={!date}
                                        className={`
                                            aspect-square p-1 rounded-lg text-sm transition relative
                                            ${!date ? 'invisible' : ''}
                                            ${isSelected ? 'bg-purple-600 text-white font-bold' : ''}
                                            ${!isSelected && isToday ? 'bg-purple-50 border-2 border-purple-300 font-semibold' : ''}
                                            ${!isSelected && !isToday && hasAppointment ? 'bg-gradient-to-br from-green-50 to-yellow-50 border border-gray-300 hover:shadow-md' : ''}
                                            ${!isSelected && !isToday && !hasAppointment ? 'hover:bg-gray-100' : ''}
                                        `}
                                    >
                                        {date && (
                                            <>
                                                <span className="block">{date.getDate()}</span>
                                                {hasAppointment && !isSelected && (
                                                    <div className="absolute bottom-0 left-1 right-1 flex justify-center gap-0.5">
                                                        {paidCount > 0 && (
                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                                        )}
                                                        {totalCount > paidCount && (
                                                            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                                                        )}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Legend */}
                        <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Leyenda:</p>
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span>Cita Pagada</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <span>Cita Pendiente</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                                <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                                <span>Día Seleccionado</span>
                            </div>
                        </div>
                    </div>

                    {/* Appointments List */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">
                                {selectedDate
                                    ? `Citas del ${selectedDate.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' })}`
                                    : 'Todas las Citas'}
                            </h3>
                            {selectedDate && (
                                <button
                                    onClick={() => setSelectedDate(null)}
                                    className="text-sm text-purple-600 hover:text-purple-800"
                                >
                                    Ver todas
                                </button>
                            )}
                        </div>

                        <div className="space-y-3 max-h-[600px] overflow-y-auto">
                            {filteredAppointments.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                                    <p>No hay citas {selectedDate ? 'en esta fecha' : 'programadas'}</p>
                                </div>
                            ) : (
                                filteredAppointments.map((appointment) => {
                                    const statusConfig = getStatusBadge(appointment.status);
                                    const StatusIcon = statusConfig.icon;

                                    return (
                                        <div
                                            key={appointment.id}
                                            className={`border-2 rounded-lg p-4 hover:shadow-md transition ${statusConfig.color}`}
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <User className="w-4 h-4" />
                                                        <span className="font-semibold">{appointment.clientName}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm opacity-80">
                                                        <Mail className="w-3 h-3" />
                                                        <span>{appointment.clientEmail}</span>
                                                    </div>
                                                </div>
                                                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border-2 ${statusConfig.color}`}>
                                                    <StatusIcon className="w-4 h-4" />
                                                    {statusConfig.label}
                                                </div>
                                            </div>

                                            <div className="space-y-1 text-sm mt-3">
                                                <div className="flex items-center gap-2">
                                                    <CalendarIcon className="w-4 h-4" />
                                                    <span className="font-medium">{appointment.service.commercialName}</span>
                                                    {appointment.sessionRecorded && (
                                                        <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full">+ Grabación</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{formatTime(appointment.scheduledTime)}</span>
                                                </div>
                                                <div className="flex items-center gap-2 font-semibold">
                                                    <DollarSign className="w-4 h-4" />
                                                    <span>{appointment.finalPrice.toLocaleString('es-CO')} COP</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
