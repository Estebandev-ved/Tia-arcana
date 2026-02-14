'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message || 'Error al solicitar recuperación');

            setStatus('success');
            setMessage(data.message);
        } catch (err) {
            setStatus('error');
            setMessage(err instanceof Error ? err.message : 'Error desconocido');
        }
    };

    return (
        <section className="min-h-screen py-20 px-4 bg-mystic-gradient relative flex items-center justify-center">
            <div className="absolute inset-0 stars-bg opacity-40" />
            <div className="relative z-10 w-full max-w-md">
                <div className="card-mystic p-8 text-center">
                    <span className="text-5xl mb-4 block">🔐</span>
                    <h1 className="font-serif text-3xl text-accent-gold mb-2">Recuperar Cuenta</h1>
                    <p className="text-text-muted mb-8">Ingresa tu email o celular asociado</p>

                    {status === 'success' ? (
                        <div className="bg-green-500/20 border border-green-500 text-green-200 p-4 rounded-lg">
                            <p>{message}</p>
                            <Link href="/login" className="btn-gold mt-4 inline-block w-full">
                                Volver al Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {status === 'error' && (
                                <div className="bg-red-500/20 text-red-200 p-3 rounded-lg text-sm">{message}</div>
                            )}

                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold outline-none"
                                placeholder="Email o Celular"
                            />

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full btn-gold py-3"
                            >
                                {status === 'loading' ? 'Enviando...' : 'Enviar Enlace de Recuperación'}
                            </button>

                            <Link href="/login" className="block text-sm text-accent-gold hover:underline">
                                Cancelar y volver
                            </Link>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
