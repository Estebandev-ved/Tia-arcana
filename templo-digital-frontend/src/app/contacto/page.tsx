'use client';

import { useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function ContactoPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await api.submitContact({ name, email, phone, message });
            setSuccess(true);
            // Reset form
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');

            // Reset success message after 5 seconds
            setTimeout(() => setSuccess(false), 5000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al enviar el mensaje');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-mystic-gradient relative overflow-hidden">
            <div className="particles" />
            <div className="absolute inset-0 stars-bg opacity-30" />

            <div className="relative z-10 py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                            <span className="shimmer">Contáctanos</span>
                        </h1>
                        <p className="text-text-muted max-w-2xl mx-auto">
                            ¿Tienes preguntas sobre nuestros servicios? ¿Necesitas orientación para elegir la sesión perfecta?
                            Estamos aquí para ayudarte.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Contact Info */}
                        <div className="space-y-6">
                            {/* Info Cards */}
                            <div className="card-mystic p-6">
                                <div className="text-3xl mb-3">📧</div>
                                <h3 className="font-serif text-lg text-accent-cream mb-2">Email</h3>
                                <p className="text-text-muted text-sm">contacto@latiarcana.com</p>
                            </div>

                            <div className="card-mystic p-6">
                                <div className="text-3xl mb-3">📱</div>
                                <h3 className="font-serif text-lg text-accent-cream mb-2">WhatsApp</h3>
                                <p className="text-text-muted text-sm">+57 300 123 4567</p>
                            </div>

                            <div className="card-mystic p-6">
                                <div className="text-3xl mb-3">⏰</div>
                                <h3 className="font-serif text-lg text-accent-cream mb-2">Horario</h3>
                                <p className="text-text-muted text-sm">
                                    Lunes a Viernes<br />
                                    9:00 AM - 6:00 PM
                                </p>
                            </div>

                            <div className="card-mystic p-6 bg-accent-purple/10 border-accent-purple/30">
                                <p className="text-sm text-text-muted">
                                    💡 <span className="font-semibold text-accent-purple">Consulta Gratuita:</span> Agenda 15 minutos
                                    sin compromiso para que te ayudemos a elegir el servicio perfecto
                                </p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="card-mystic p-8">
                                <h2 className="font-serif text-2xl text-accent-cream mb-6">Envíanos un Mensaje</h2>

                                {success && (
                                    <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300">
                                        ✓ Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.
                                    </div>
                                )}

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
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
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
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                        text-text-light placeholder:text-text-muted
                        focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                        transition-all"
                                            placeholder="tu@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">
                                            Teléfono (opcional)
                                        </label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                        text-text-light placeholder:text-text-muted
                        focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                        transition-all"
                                            placeholder="+57 300 123 4567"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">
                                            Mensaje *
                                        </label>
                                        <textarea
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                        text-text-light placeholder:text-text-muted resize-none
                        focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                        transition-all"
                                            placeholder="¿Cómo podemos ayudarte?"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="btn-mystic w-full disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                </svg>
                                                Enviando...
                                            </span>
                                        ) : (
                                            'Enviar Mensaje'
                                        )}
                                    </button>
                                </div>
                            </form>

                            <div className="mt-6 text-center">
                                <Link href="/" className="text-text-muted hover:text-accent-purple transition-colors">
                                    ← Volver al inicio
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
