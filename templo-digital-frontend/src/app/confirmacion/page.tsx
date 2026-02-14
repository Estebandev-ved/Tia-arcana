'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function ConfirmacionPage() {
    const searchParams = useSearchParams();
    const [orderDetails, setOrderDetails] = useState<{
        orderId: string | null;
        service: string | null;
        date: string | null;
        email: string | null;
    }>({
        orderId: null,
        service: null,
        date: null,
        email: null,
    });

    useEffect(() => {
        // Get order details from URL params
        setOrderDetails({
            orderId: searchParams.get('orderId'),
            service: searchParams.get('service'),
            date: searchParams.get('date'),
            email: searchParams.get('email'),
        });
    }, [searchParams]);

    return (
        <section className="min-h-screen py-20 px-4 bg-mystic-gradient relative flex items-center justify-center">
            <div className="absolute inset-0 stars-bg opacity-40" />
            <div className="particles" />

            <div className="relative z-10 w-full max-w-2xl">
                <div className="card-mystic p-8 text-center">
                    {/* Success Animation */}
                    <div className="mb-8">
                        <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full flex items-center justify-center glow-mystic scale-in">
                            <span className="text-5xl">✨</span>
                        </div>
                    </div>

                    {/* Title */}
                    <h1 className="font-serif text-3xl md:text-4xl text-accent-gold mb-4">
                        ¡Pago Confirmado!
                    </h1>
                    <p className="text-text-light text-lg mb-8">
                        Tu sesión ha sido agendada exitosamente
                    </p>

                    {/* Order Details */}
                    <div className="bg-secondary rounded-lg p-6 mb-8 text-left">
                        <h2 className="font-serif text-xl text-accent-gold mb-4 text-center">
                            Detalles de tu Reserva
                        </h2>

                        <div className="space-y-3">
                            {orderDetails.orderId && (
                                <div className="flex justify-between border-b border-border-subtle pb-2">
                                    <span className="text-text-muted">Número de orden:</span>
                                    <span className="text-text-light font-medium">#{orderDetails.orderId}</span>
                                </div>
                            )}

                            {orderDetails.service && (
                                <div className="flex justify-between border-b border-border-subtle pb-2">
                                    <span className="text-text-muted">Servicio:</span>
                                    <span className="text-text-light font-medium">{orderDetails.service}</span>
                                </div>
                            )}

                            {orderDetails.date && (
                                <div className="flex justify-between border-b border-border-subtle pb-2">
                                    <span className="text-text-muted">Fecha y hora:</span>
                                    <span className="text-text-light font-medium">{orderDetails.date}</span>
                                </div>
                            )}

                            <div className="flex justify-between">
                                <span className="text-text-muted">Estado:</span>
                                <span className="text-green-400 font-medium">Confirmado ✓</span>
                            </div>
                        </div>
                    </div>

                    {/* What's Next */}
                    <div className="bg-primary/50 rounded-lg p-6 mb-8 text-left">
                        <h3 className="font-serif text-lg text-accent-gold mb-4">
                            ¿Qué sigue?
                        </h3>
                        <ul className="space-y-3 text-text-muted">
                            <li className="flex items-start gap-3">
                                <span className="text-accent-gold mt-1">📧</span>
                                <span>Recibirás un email de confirmación con los detalles y el enlace de la videollamada.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-gold mt-1">⏰</span>
                                <span>Te enviaremos un recordatorio 24 horas y 1 hora antes de tu sesión.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-accent-gold mt-1">💡</span>
                                <span>Prepara un espacio tranquilo y ten a mano tus preguntas o temas a tratar.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/mi-cuenta" className="btn-gold px-6 py-3">
                            Ver Mis Reservas
                        </Link>
                        <Link href="/" className="btn-silver px-6 py-3">
                            Volver al Inicio
                        </Link>
                    </div>

                    {/* Support */}
                    <p className="text-text-muted text-sm mt-8">
                        ¿Tienes alguna duda?{' '}
                        <a
                            href="https://wa.me/573001234567"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-gold hover:underline"
                        >
                            Contáctanos por WhatsApp
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
