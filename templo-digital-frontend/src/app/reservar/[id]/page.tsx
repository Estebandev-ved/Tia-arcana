'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, Service, CreateOrderData } from '@/lib/api';
import Link from 'next/link';
import CalendarPicker from '@/components/CalendarPicker';

export default function ReservarServicioPage() {
    const params = useParams();
    const router = useRouter();
    const serviceId = Number(params.id);

    const [service, setService] = useState<Service | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Form data
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [appointmentDate, setAppointmentDate] = useState('');
    const [includeRecording, setIncludeRecording] = useState(false);

    useEffect(() => {
        async function fetchService() {
            try {
                const data = await api.getService(serviceId);
                setService(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar el servicio');
            } finally {
                setLoading(false);
            }
        }
        if (serviceId) {
            fetchService();
        }
    }, [serviceId]);

    const handleDateTimeSelect = (dateTime: string) => {
        setAppointmentDate(dateTime);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!appointmentDate) {
            setError('Por favor selecciona una fecha y hora para tu sesión');
            return;
        }

        setSubmitting(true);

        try {
            const orderData: CreateOrderData = {
                serviceId,
                clientEmail,
                clientName,
                appointmentDate,
                includeRecording,
            };

            await api.createOrder(orderData);
            setSuccess(true);

            // Redirect to confirmation page after 2 seconds
            setTimeout(() => {
                router.push('/confirmacion?service=' + encodeURIComponent(service?.commercialName || ''));
            }, 2000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al procesar la reserva');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mystic-gradient">
                <div className="text-center">
                    <div className="inline-block animate-spin h-16 w-16 border-4 border-accent-purple border-t-transparent rounded-full mb-4"></div>
                    <p className="text-text-muted">Cargando...</p>
                </div>
            </div>
        );
    }

    if (error && !service) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mystic-gradient px-4">
                <div className="card-mystic p-8 text-center max-w-md">
                    <span className="text-5xl block mb-4">⚠️</span>
                    <h1 className="text-2xl font-serif text-accent-gold mb-4">Error</h1>
                    <p className="text-text-muted mb-6">{error}</p>
                    <Link href="/servicios" className="btn-mystic">
                        Ver Servicios
                    </Link>
                </div>
            </div>
        );
    }

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mystic-gradient px-4">
                <div className="card-mystic p-8 text-center max-w-md">
                    <span className="text-6xl block mb-4 animate-bounce">✨</span>
                    <h1 className="text-3xl font-serif text-accent-gold mb-4">¡Reserva Exitosa!</h1>
                    <p className="text-text-muted mb-6">
                        Hemos recibido tu solicitud. Pronto recibirás un correo con los detalles de tu sesión.
                    </p>
                    <p className="text-sm text-text-muted">Redirigiendo...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-mystic-gradient relative overflow-hidden">
            <div className="particles" />
            <div className="absolute inset-0 stars-bg opacity-30" />

            <div className="relative z-10 py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <Link href="/servicios" className="text-accent-purple hover:text-accent-fuchsia transition-colors inline-flex items-center gap-2 mb-4">
                            ← Volver a servicios
                        </Link>
                        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 shimmer">
                            Reservar Sesión
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Service Info & Form */}
                        <div className="space-y-6">
                            {/* Service Card */}
                            <div className="card-mystic p-6">
                                <h2 className="font-serif text-2xl text-accent-cream mb-4">
                                    {service?.commercialName}
                                </h2>
                                <p className="text-text-muted text-sm mb-6">
                                    {service?.description || 'Sesión personalizada de orientación espiritual'}
                                </p>

                                <div className="border-t border-mystic/30 pt-6">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-text-muted">Precio base:</span>
                                        <span className="text-accent-gold font-semibold text-lg">
                                            ${service?.price.toLocaleString('es-CO')} {service?.currency || 'COP'}
                                        </span>
                                    </div>
                                    {includeRecording && (
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-text-muted">Grabación:</span>
                                            <span className="text-accent-purple font-semibold">
                                                +$20,000 COP
                                            </span>
                                        </div>
                                    )}
                                    <div className="border-t border-mystic/30 pt-3 mt-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-text-light font-semibold">Total:</span>
                                            <span className="text-accent-gold font-bold text-xl">
                                                ${((service?.price || 0) + (includeRecording ? 20000 : 0)).toLocaleString('es-CO')} COP
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Form */}
                            <form id="tour-user-form" onSubmit={handleSubmit} className="card-mystic p-6">
                                <h3 className="font-serif text-xl text-accent-cream mb-6">Tus Datos</h3>

                                {error && (
                                    <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">
                                            Nombre Completo *
                                        </label>
                                        <input
                                            type="text"
                                            value={clientName}
                                            onChange={(e) => setClientName(e.target.value)}
                                            required
                                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                                                text-text-light placeholder:text-text-muted
                                                focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                                                transition-all"
                                            placeholder="Tu nombre"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">
                                            Correo Electrónico *
                                        </label>
                                        <input
                                            type="email"
                                            value={clientEmail}
                                            onChange={(e) => setClientEmail(e.target.value)}
                                            required
                                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                                                text-text-light placeholder:text-text-muted
                                                focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                                                transition-all"
                                            placeholder="tu@email.com"
                                        />
                                    </div>

                                    <div className="border border-accent-purple/30 rounded-lg p-4 bg-accent-purple/5">
                                        <label className="flex items-start gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={includeRecording}
                                                onChange={(e) => setIncludeRecording(e.target.checked)}
                                                className="mt-1 w-5 h-5 rounded border-accent-purple/50 bg-secondary
                                                    focus:ring-2 focus:ring-accent-purple text-accent-purple cursor-pointer"
                                            />
                                            <div>
                                                <span className="text-text-light font-semibold group-hover:text-accent-purple transition-colors">
                                                    📹 Incluir grabación de la sesión
                                                </span>
                                                <p className="text-sm text-text-muted mt-1">
                                                    Recibe una grabación de tu sesión para revisarla cuando quieras (+$20,000 COP)
                                                </p>
                                            </div>
                                        </label>
                                    </div>

                                    <button
                                        id="tour-submit-btn"
                                        type="submit"
                                        disabled={submitting || !appointmentDate}
                                        className="btn-mystic w-full disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {submitting ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                </svg>
                                                Procesando...
                                            </span>
                                        ) : (
                                            '✨ Confirmar Reserva'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Calendar */}
                        <div id="tour-calendar">
                            <div className="card-mystic p-6">
                                <h3 className="font-serif text-xl text-accent-cream mb-6">
                                    📅 Selecciona Fecha y Hora
                                </h3>
                                <div id="tour-time-slots">
                                    <CalendarPicker
                                        onDateTimeSelect={handleDateTimeSelect}
                                        selectedDateTime={appointmentDate}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
