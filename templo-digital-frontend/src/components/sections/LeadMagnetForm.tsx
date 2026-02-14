'use client';

import { useState } from 'react';

export default function LeadMagnetForm() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/marketing/lead-magnet?email=${encodeURIComponent(email)}`, {
                method: 'POST',
            });

            if (!response.ok) {
                throw new Error('Error al enviar la solicitud');
            }

            setSuccess(true);
            setEmail('');

            // Resetear mensaje de éxito después de 5 segundos
            setTimeout(() => setSuccess(false), 5000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al procesar la solicitud');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card-mystic p-8">
            {success ? (
                <div className="text-center">
                    <span className="text-5xl mb-4 block animate-bounce">✨</span>
                    <h3 className="text-xl font-serif text-accent-gold mb-2">
                        ¡Bienvenida al Templo!
                    </h3>
                    <p className="text-text-muted text-sm">
                        Revisa tu correo. Tu ritual semanal está en camino.
                    </p>
                </div>
            ) : (
                <>
                    <h3 className="font-serif text-xl text-accent-gold mb-4">
                        Recibe tu Ritual Semanal Gratis
                    </h3>
                    <p className="text-text-muted text-sm mb-4">
                        Cada lunes, un nuevo ritual en tu email para comenzar la semana con energía positiva.
                    </p>

                    {error && (
                        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            required
                            className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                        text-text-light placeholder:text-text-muted
                        focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                        transition-all"
                        />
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
                                'Quiero Mi Ritual Gratis ✨'
                            )}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}
