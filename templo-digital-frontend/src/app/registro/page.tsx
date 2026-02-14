'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [passwordStrength, setPasswordStrength] = useState(0);

    const checkPasswordStrength = (pass: string) => {
        let strength = 0;
        if (pass.length >= 8) strength += 1; // Longitud
        if (/[A-Z]/.test(pass)) strength += 1; // Mayúscula
        if (/[0-9]/.test(pass)) strength += 1; // Número
        if (/[^A-Za-z0-9]/.test(pass)) strength += 1; // Símbolo
        setPasswordStrength(strength);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setError('');
        if (name === 'password') checkPasswordStrength(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden');
            setLoading(false);
            return;
        }

        if (passwordStrength < 3) {
            setError('La contraseña es muy débil. Usa mayúsculas, números y al menos 8 caracteres.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    fullName: formData.fullName,
                    phoneNumber: formData.phoneNumber, // Enviar teléfono
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                // Manejar errores de validación del backend
                if (data.errors) {
                    const errorMsg = Object.values(data.errors).join(', ');
                    throw new Error(errorMsg);
                }
                throw new Error(data.message || 'Error al registrar usuario');
            }

            router.push('/login?registered=true');
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Error al registrar.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen py-20 px-4 bg-mystic-gradient relative flex items-center justify-center">
            <div className="absolute inset-0 stars-bg opacity-40" />
            <div className="particles" />

            <div className="relative z-10 w-full max-w-md">
                <div className="card-mystic p-8">
                    <div className="text-center mb-8">
                        <span className="text-5xl mb-4 block">🛡️</span>
                        <h1 className="font-serif text-3xl text-accent-gold mb-2">
                            Registro Seguro
                        </h1>
                        <p className="text-text-muted">
                            Protege tu energía y tu cuenta
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm animate-pulse">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-text-light text-sm mb-2">Nombre Completo</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition"
                                placeholder="Tu nombre espiritual"
                            />
                        </div>

                        <div>
                            <label className="block text-text-light text-sm mb-2">Celular (para recuperación)</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber || ''}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition"
                                placeholder="+57 300 123 4567"
                            />
                        </div>

                        <div>
                            <label className="block text-text-light text-sm mb-2">Correo Electrónico</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition"
                                placeholder="tu@email.com"
                            />
                        </div>

                        <div>
                            <label className="block text-text-light text-sm mb-2">Contraseña</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition"
                                placeholder="Mínimo 8 caracteres, Mayúscula y Número"
                            />
                            {/* Password Strength Meter */}
                            <div className="mt-2 flex gap-1 h-1.5">
                                <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 1 ? 'bg-red-500' : 'bg-gray-700'}`} />
                                <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 2 ? 'bg-yellow-500' : 'bg-gray-700'}`} />
                                <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 3 ? 'bg-green-500' : 'bg-gray-700'}`} />
                                <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 4 ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-gray-700'}`} />
                            </div>
                            <p className="text-xs text-text-muted mt-1 text-right">
                                {passwordStrength < 2 ? 'Débil' : passwordStrength < 4 ? 'Buena' : '¡Indestructible!'}
                            </p>
                        </div>

                        <div>
                            <label className="block text-text-light text-sm mb-2">Confirmar Contraseña</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-secondary border border-border-subtle rounded-lg text-text-light focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition"
                            />
                        </div>

                        <div className="flex items-start gap-3">
                            <input type="checkbox" required className="mt-1 accent-accent-gold w-4 h-4" />
                            <label className="text-text-muted text-sm">
                                Acepto los <Link href="/terminos" className="text-accent-gold hover:underline">Términos</Link> y la <Link href="/privacidad" className="text-accent-gold hover:underline">Política de Privacidad</Link>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-gold py-4 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:transform-none"
                        >
                            {loading ? 'Protegiendo Cuenta...' : 'Crear Cuenta Segura'}
                        </button>
                    </form>

                    <p className="text-center text-text-muted mt-6">
                        ¿Ya tienes cuenta?{' '}
                        <Link href="/login" className="text-accent-gold hover:underline font-medium">
                            Inicia Sesión
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
