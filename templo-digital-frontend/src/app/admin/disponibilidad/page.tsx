'use client';

import { useState, useEffect } from 'react';
import { ApiClient } from '@/lib/api';
import { Calendar as CalendarIcon, Ban, Unlock, Info } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';

interface BlockedDate {
    id: number;
    date: string; // YYYY-MM-DD
    reason?: string;
}

export default function AvailabilityPage() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [processingDate, setProcessingDate] = useState<string | null>(null);

    useEffect(() => {
        loadBlockedDates();
    }, []);

    const loadBlockedDates = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/api/availability/blocked', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setBlockedDates(data);
            }
        } catch (error) {
            console.error('Error loading blocked dates:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleDateBlock = async (date: Date) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        const isBlocked = blockedDates.some(bd => bd.date === dateStr);
        setProcessingDate(dateStr);

        try {
            const token = localStorage.getItem('token');
            if (isBlocked) {
                // Unblock
                await fetch(`http://localhost:8080/api/availability/block?date=${dateStr}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setBlockedDates(prev => prev.filter(bd => bd.date !== dateStr));
            } else {
                // Block
                const response = await fetch('http://localhost:8080/api/availability/block', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ date: dateStr, reason: 'Bloqueado manualmente' })
                });
                if (response.ok) {
                    const newBlocked = await response.json();
                    setBlockedDates(prev => [...prev, newBlocked]);
                }
            }
        } catch (error) {
            console.error('Error toggling block:', error);
        } finally {
            setProcessingDate(null);
        }
    };

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Fill start of month padding
    const startDay = monthStart.getDay(); // 0 is Sunday
    const paddingDays = Array(startDay === 0 ? 6 : startDay - 1).fill(null); // Adjust for Monday start if needed

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <CalendarIcon className="w-8 h-8 text-purple-600" />
                        Control de Disponibilidad
                    </h1>
                    <p className="text-gray-600">Haz clic en un día para bloquearlo o desbloquearlo (Vacaciones, Feriados)</p>
                </div>

                <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg text-sm text-purple-700">
                    <Info className="w-4 h-4" />
                    <span className="font-medium">Rojo = No Disponible</span>
                </div>
            </div>

            {/* Calendar Controls */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 hover:bg-gray-100 rounded-lg">Anterior</button>
                    <h2 className="text-xl font-bold text-gray-900 capitalize">
                        {format(currentDate, 'MMMM yyyy', { locale: es })}
                    </h2>
                    <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 hover:bg-gray-100 rounded-lg">Siguiente</button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
                    {/* Headers */}
                    {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
                        <div key={day} className="bg-gray-50 py-2 text-center text-xs font-semibold text-gray-500 uppercase">
                            {day}
                        </div>
                    ))}

                    {/* Padding Days */}
                    {paddingDays.map((_, i) => (
                        <div key={`padding-${i}`} className="bg-white h-24 sm:h-32"></div>
                    ))}

                    {/* Days */}
                    {calendarDays.map((day) => {
                        const dateStr = format(day, 'yyyy-MM-dd');
                        const isBlocked = blockedDates.some(bd => bd.date === dateStr);
                        const isProcessing = processingDate === dateStr;
                        const isSunday = day.getDay() === 0;

                        return (
                            <div
                                key={day.toString()}
                                className={`bg-white h-24 sm:h-32 p-2 relative group transition-colors ${isBlocked ? 'bg-red-50' : 'hover:bg-purple-50'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday(day) ? 'bg-purple-600 text-white' :
                                            isSunday ? 'text-red-400' : 'text-gray-900'
                                        }`}>
                                        {format(day, 'd')}
                                    </span>
                                    {isBlocked && <Ban className="w-4 h-4 text-red-500" />}
                                </div>

                                {/* Status / Action Area */}
                                <button
                                    onClick={() => toggleDateBlock(day)}
                                    disabled={isProcessing}
                                    className={`absolute inset-0 w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur-sm ${isProcessing ? 'opacity-100' : ''
                                        }`}
                                >
                                    {isProcessing ? (
                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                                    ) : isBlocked ? (
                                        <div className="flex flex-col items-center text-green-600 font-medium">
                                            <Unlock className="w-6 h-6 mb-1" />
                                            <span>Desbloquear</span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center text-red-600 font-medium">
                                            <Ban className="w-6 h-6 mb-1" />
                                            <span>Bloquear</span>
                                        </div>
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
