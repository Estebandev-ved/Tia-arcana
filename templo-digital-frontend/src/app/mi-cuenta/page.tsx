'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { api, Resource } from '@/lib/api';
import Link from 'next/link';

export default function MiCuentaPage() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();

    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [authLoading, isAuthenticated, router]);

    useEffect(() => {
        if (isAuthenticated && user) {
            // TODO: Extract userId from JWT token properly
            // For now, usando un userId hardcodeado para testing
            async function fetchResources() {
                try {
                    // En producción, el userId vendría del token JWT
                    const userId = 1; // Temporal
                    const data = await api.getMyResources(userId);
                    setResources(data);
                } catch (err) {
                    console.error('Error cargando recursos:', err);
                    setError('No se pudieron cargar tus recursos');
                } finally {
                    setLoading(false);
                }
            }
            fetchResources();
        }
    }, [isAuthenticated, user]);

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mystic-gradient">
                <div className="text-center">
                    <div className="inline-block animate-spin h-16 w-16 border-4 border-accent-purple border-t-transparent rounded-full mb-4"></div>
                    <p className="text-text-muted">Cargando...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="min-h-screen bg-mystic-gradient relative overflow-hidden">
            <div className="particles" />
            <div className="absolute inset-0 stars-bg opacity-30" />

            <div className="relative z-10 py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h1 className="font-serif text-4xl md:text-5xl font-bold shimmer">
                                Mi Cuenta
                            </h1>
                            <p className="text-text-muted mt-2">
                                Bienvenida de nuevo, {user?.email}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* DEBUG - Temporal para ver qué está pasando */}
                            {console.log('🔍 DEBUG - user:', user)}
                            {console.log('🔍 DEBUG - user.role:', user?.role)}
                            {console.log('🔍 DEBUG - ¿Es ADMIN?:', user?.role === 'ADMIN')}

                            {/* Admin Panel Button - Solo visible para ADMIN */}
                            {user?.role === 'ADMIN' && (
                                <Link
                                    href="/admin"
                                    className="px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-semibold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                                >
                                    <span>⚙️</span>
                                    Panel de Admin
                                </Link>
                            )}
                            <button
                                onClick={handleLogout}
                                className="btn-mystic"
                            >
                                Cerrar Sesión
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Profile Info */}
                        <div className="space-y-6">
                            <div className="card-mystic p-6">
                                <h2 className="font-serif text-2xl text-accent-cream mb-4">Perfil</h2>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-text-muted text-sm">Correo</p>
                                        <p className="text-text-light">{user?.email}</p>
                                    </div>
                                    {user?.fullName && (
                                        <div>
                                            <p className="text-text-muted text-sm">Nombre</p>
                                            <p className="text-text-light">{user.fullName}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="card-mystic p-6 bg-accent-purple/10 border-accent-purple/30">
                                <h3 className="font-serif text-lg text-accent-purple mb-2">
                                    ✨ Próximamente
                                </h3>
                                <p className="text-text-muted text-sm">
                                    Estamos trabajando en nuevas funcionalidades para tu área privada.
                                </p>
                            </div>
                        </div>

                        {/* My Resources */}
                        <div className="lg:col-span-2">
                            <div className="card-mystic p-8">
                                <h2 className="font-serif text-2xl text-accent-cream mb-6">
                                    Mis Recursos
                                </h2>

                                {loading ? (
                                    <div className="text-center py-12">
                                        <div className="inline-block animate-spin h-12 w-12 border-4 border-accent-purple border-t-transparent rounded-full"></div>
                                    </div>
                                ) : error ? (
                                    <div className="text-center py-12">
                                        <p className="text-text-muted mb-4">{error}</p>
                                    </div>
                                ) : resources.length === 0 ? (
                                    <div className="text-center py-12">
                                        <span className="text-6xl block mb-4">📦</span>
                                        <h3 className="font-serif text-xl text-accent-cream mb-2">
                                            Aún no tienes recursos
                                        </h3>
                                        <p className="text-text-muted mb-6">
                                            Después de tu primera sesión, tus recursos aparecerán aquí.
                                        </p>
                                        <Link href="/servicios" className="btn-mystic inline-block">
                                            Explorar Servicios
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {resources.map((resource) => (
                                            <div
                                                key={resource.id}
                                                className="flex items-center justify-between p-4 bg-secondary border border-mystic/30 rounded-lg hover:border-accent-purple/50 transition-colors"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="text-3xl">
                                                        {resource.type === 'PDF' ? '📄' :
                                                            resource.type === 'VIDEO' ? '🎥' :
                                                                resource.type === 'AUDIO' ? '🎵' : '📦'}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-text-light font-semibold">{resource.title}</h4>
                                                        <p className="text-text-muted text-sm">{resource.type}</p>
                                                    </div>
                                                </div>
                                                <a
                                                    href={resource.fileUrl}
                                                    download
                                                    className="btn-mystic text-sm"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Descargar
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* My Appointments/Orders Section */}
                            <div className="card-mystic p-8 mt-8">
                                <h2 className="font-serif text-2xl text-accent-cream mb-6">
                                    Mis Citas
                                </h2>
                                <div className="text-center py-12">
                                    <span className="text-6xl block mb-4">📅</span>
                                    <h3 className="font-serif text-xl text-accent-cream mb-2">
                                        Próximamente
                                    </h3>
                                    <p className="text-text-muted">
                                        Pronto podrás ver y gestionar tus citas desde aquí.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
