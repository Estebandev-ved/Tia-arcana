'use client';

import { useState, useEffect } from 'react';
import { api, TimeSlot as APITimeSlot } from '@/lib/api';

interface CalendarPickerProps {
    onDateTimeSelect: (dateTime: string) => void;
    selectedDateTime: string;
}

export default function CalendarPicker({ onDateTimeSelect, selectedDateTime }: CalendarPickerProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string>('');
    const [availableSlots, setAvailableSlots] = useState<APITimeSlot[]>([]);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [error, setError] = useState('');

    // Get days in month
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();

        return { daysInMonth, startingDay };
    };

    // Navigate months
    const prevMonth = () => {
        const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
        // Don't allow going to past months
        if (newMonth >= new Date(new Date().getFullYear(), new Date().getMonth(), 1)) {
            setCurrentMonth(newMonth);
        }
    };

    const nextMonth = () => {
        // Limit to 3 months ahead
        const maxMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 3, 1);
        const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
        if (newMonth <= maxMonth) {
            setCurrentMonth(newMonth);
        }
    };

    // Check if date is in the past
    const isPastDate = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    // Check if date is Sunday (closed)
    const isSunday = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date.getDay() === 0;
    };

    // Check if date is today
    const isToday = (day: number) => {
        const today = new Date();
        return (
            day === today.getDate() &&
            currentMonth.getMonth() === today.getMonth() &&
            currentMonth.getFullYear() === today.getFullYear()
        );
    };

    // Check if date is selected
    const isSelected = (day: number) => {
        if (!selectedDate) return false;
        return (
            day === selectedDate.getDate() &&
            currentMonth.getMonth() === selectedDate.getMonth() &&
            currentMonth.getFullYear() === selectedDate.getFullYear()
        );
    };

    // Fetch availability from API when date is selected
    const fetchAvailability = async (date: Date) => {
        setLoadingSlots(true);
        setError('');

        try {
            const dateStr = date.toISOString().split('T')[0];
            const response = await api.getAvailabilityForDate(dateStr);
            setAvailableSlots(response.slots);
        } catch (err) {
            console.error('Error fetching availability:', err);
            setError('No se pudo cargar la disponibilidad');
            // Fallback to simulated slots if API fails
            setAvailableSlots([
                { time: '09:00', available: true, remainingSpots: 1 },
                { time: '10:00', available: true, remainingSpots: 1 },
                { time: '11:00', available: true, remainingSpots: 1 },
                { time: '14:00', available: true, remainingSpots: 1 },
                { time: '15:00', available: true, remainingSpots: 1 },
                { time: '16:00', available: true, remainingSpots: 1 },
                { time: '17:00', available: true, remainingSpots: 1 },
                { time: '18:00', available: true, remainingSpots: 1 },
                { time: '19:00', available: true, remainingSpots: 1 },
                { time: '20:00', available: true, remainingSpots: 1 },
            ]);
        } finally {
            setLoadingSlots(false);
        }
    };

    // Handle date selection
    const handleDateClick = (day: number) => {
        if (isPastDate(day) || isSunday(day)) return;

        const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        setSelectedDate(newDate);
        setSelectedTime('');
        fetchAvailability(newDate);
    };

    // Handle time selection
    const handleTimeClick = (time: string) => {
        setSelectedTime(time);

        if (selectedDate) {
            const dateTime = `${selectedDate.toISOString().split('T')[0]}T${time}`;
            onDateTimeSelect(dateTime);
        }
    };

    const { daysInMonth, startingDay } = getDaysInMonth(currentMonth);
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    // Generate calendar days
    const calendarDays = [];
    for (let i = 0; i < startingDay; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="h-10" />);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const past = isPastDate(day);
        const sunday = isSunday(day);
        const today = isToday(day);
        const selected = isSelected(day);
        const disabled = past || sunday;

        calendarDays.push(
            <button
                key={day}
                onClick={() => handleDateClick(day)}
                disabled={disabled}
                className={`h-10 w-10 rounded-full flex items-center justify-center text-sm transition-all
          ${disabled
                        ? 'text-text-muted/40 cursor-not-allowed'
                        : 'hover:bg-accent-purple/20 cursor-pointer'}
          ${sunday && !past ? 'text-red-500/50' : ''}
          ${today && !selected ? 'border border-accent-gold' : ''}
          ${selected
                        ? 'bg-accent-gold text-secondary font-bold'
                        : 'text-text-light'}
        `}
                title={sunday ? 'Cerrado los domingos' : ''}
            >
                {day}
            </button>
        );
    }

    return (
        <div className="space-y-6">
            {/* Calendar */}
            <div className="bg-secondary rounded-lg p-4 border border-mystic/30">
                {/* Month Navigation */}
                <div className="flex justify-between items-center mb-4">
                    <button
                        onClick={prevMonth}
                        className="p-2 hover:bg-accent-purple/20 rounded-lg transition-colors text-text-light disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={currentMonth <= new Date(new Date().getFullYear(), new Date().getMonth(), 1)}
                    >
                        ←
                    </button>
                    <h3 className="font-serif text-lg text-accent-gold">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </h3>
                    <button
                        onClick={nextMonth}
                        className="p-2 hover:bg-accent-purple/20 rounded-lg transition-colors text-text-light"
                    >
                        →
                    </button>
                </div>

                {/* Day Names */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {dayNames.map((day, index) => (
                        <div
                            key={day}
                            className={`h-8 flex items-center justify-center text-xs font-medium ${index === 0 ? 'text-red-500/70' : 'text-text-muted'
                                }`}
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1">
                    {calendarDays}
                </div>

                {/* Legend */}
                <div className="mt-4 pt-4 border-t border-mystic/30 flex flex-wrap gap-4 text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full border border-accent-gold"></div>
                        <span>Hoy</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-accent-gold"></div>
                        <span>Seleccionado</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                        <span>Cerrado (Dom)</span>
                    </div>
                </div>
            </div>

            {/* Time Slots */}
            {selectedDate && (
                <div className="bg-secondary rounded-lg p-4 border border-mystic/30 fade-in">
                    <h4 className="font-serif text-accent-gold mb-3">
                        Horarios disponibles para el {selectedDate.getDate()} de {monthNames[selectedDate.getMonth()]}
                    </h4>

                    {loadingSlots ? (
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin h-8 w-8 border-4 border-accent-purple border-t-transparent rounded-full"></div>
                            <p className="text-text-muted text-sm mt-2">Cargando horarios...</p>
                        </div>
                    ) : error ? (
                        <p className="text-yellow-400 text-sm">{error}</p>
                    ) : availableSlots.filter(s => s.available).length === 0 ? (
                        <div className="text-center py-6">
                            <span className="text-4xl block mb-2">📅</span>
                            <p className="text-text-muted text-sm">
                                No hay horarios disponibles para esta fecha.<br />
                                Por favor selecciona otro día.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                            {availableSlots.map(slot => (
                                <button
                                    key={slot.time}
                                    onClick={() => slot.available && handleTimeClick(slot.time)}
                                    disabled={!slot.available}
                                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all
                    ${!slot.available
                                            ? 'bg-secondary/50 text-text-muted/40 cursor-not-allowed line-through'
                                            : selectedTime === slot.time
                                                ? 'bg-accent-gold text-secondary'
                                                : 'bg-primary hover:bg-accent-purple/20 text-text-light'
                                        }
                  `}
                                >
                                    {slot.time}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Selected DateTime Display */}
            {selectedDate && selectedTime && (
                <div className="bg-accent-gold/10 border border-accent-gold/30 rounded-lg p-4 text-center fade-in">
                    <p className="text-text-muted text-sm">Tu cita:</p>
                    <p className="text-accent-gold font-serif text-xl">
                        {selectedDate.getDate()} de {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()} a las {selectedTime}
                    </p>
                    <p className="text-text-muted text-xs mt-2">
                        ✓ Horario confirmado
                    </p>
                </div>
            )}
        </div>
    );
}
