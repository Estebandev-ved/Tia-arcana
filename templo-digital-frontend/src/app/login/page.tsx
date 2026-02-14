'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, register } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
                router.push('/mi-cuenta');
            } else {
                await register(email, password, fullName);
                // After registration, log them in
                await login(email, password);
                router.push('/mi-cuenta');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al procesar la solicitud');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-mystic-gradient relative overflow-hidden">
            {/* Background effects */}
            <div className="particles" />
            <div className="absolute inset-0 stars-bg opacity-30" />

            {/* Orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-purple/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent-fuchsia/20 rounded-full blur-3xl animate-pulse delay-1000" />

            <div className="relative z-10 w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="relative w-24 h-24 mx-auto mb-4 float">
                        <Image
                            src="/logosinfondo.png"
                            alt="La Tía Arcana"
                            fill
                            className="object-contain drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                        />
                    </div>
                    <h1 className="font-serif text-3xl shimmer">
                        {isLogin ? 'Bienvenida de Nuevo' : 'Únete al Templo'}
                    </h1>
                    <p className="text-text-muted mt-2">
                        {isLogin
                            ? 'Accede a tu área privada'
                            : 'Crea tu cuenta para acceder a recursos exclusivos'}
                    </p>
                </div>

                {/* Form Card */}
                <div className="card-mystic p-8 border-glow">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {!isLogin && (
                            <div>
                                <label className="block text-sm text-text-muted mb-2">Nombre Completo</label>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Tu nombre"
                                    required={!isLogin}
                                    className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                           text-text-light placeholder:text-text-muted
                           focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                           transition-all"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm text-text-muted mb-2">Correo Electrónico</label>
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
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-2">Contraseña</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                minLength={6}
                                className="w-full px-4 py-3 bg-secondary border border-mystic/30 rounded-lg 
                         text-text-light placeholder:text-text-muted
                         focus:outline-none focus:border-accent-purple focus:ring-1 focus:ring-accent-purple
                         transition-all"
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                                {error}
                            </div>
                        )}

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
                                    Procesando...
                                </span>
                            ) : (
                                isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'
                            )}
                        </button>
                    </form>

                    {/* Toggle */}
                    <div className="mt-6 text-center">
                        <p className="text-text-muted text-sm">
                            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setError('');
                                }}
                                className="ml-2 text-accent-purple hover:text-accent-fuchsia transition-colors"
                            >
                                {isLogin ? 'Regístrate' : 'Inicia Sesión'}
                            </button>
                        </p>
                    </div>

                    {/* Forgot password */}
                    {isLogin && (
                        <div className="mt-4 text-center">
                            <Link
                                href="/recuperar"
                                className="text-sm text-text-muted hover:text-accent-gold transition-colors"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>
                    )}
                </div>

                {/* Back home */}
                <div className="mt-6 text-center">
                    <Link href="/" className="text-text-muted hover:text-accent-purple transition-colors">
                        ← Volver al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}
