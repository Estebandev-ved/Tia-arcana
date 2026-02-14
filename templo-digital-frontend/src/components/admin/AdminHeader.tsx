'use client';

import { useRouter, usePathname } from 'next/navigation';
import { User, LogOut, Bell, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AdminHeaderProps {
    onStartTutorial?: () => void;
}

export default function AdminHeader({ onStartTutorial }: AdminHeaderProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [adminEmail, setAdminEmail] = useState('');

    useEffect(() => {
        // Obtener email del admin desde localStorage o API
        const email = localStorage.getItem('userEmail') || 'admin@latiarcana.com';
        setAdminEmail(email);
    }, []);

    const handleLogout = () => {
        // Limpiar localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userEmail');

        // Redirigir a login
        router.push('/login');
    };

    // Obtener nombre de la página actual
    const getPageTitle = () => {
        const segments = pathname.split('/').filter(Boolean);
        if (segments.length === 1) return 'Dashboard';

        const page = segments[segments.length - 1];
        return page.charAt(0).toUpperCase() + page.slice(1);
    };

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Título de la página */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Panel de administración
                    </p>
                </div>

                {/* Acciones del usuario */}
                <div className="flex items-center gap-4">
                    {/* Botón de Ayuda / Tutorial */}
                    {onStartTutorial && (
                        <button
                            onClick={onStartTutorial}
                            className="flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors"
                            title="Ver Guía Interactiva"
                        >
                            <HelpCircle className="w-5 h-5" />
                            <span className="hidden sm:inline font-medium">Ayuda</span>
                        </button>
                    )}

                    {/* Notificaciones */}
                    <button
                        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Notificaciones"
                    >
                        <Bell className="w-5 h-5 text-gray-600" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* Usuario */}
                    <div id="admin-profile" className="flex items-center gap-3 pl-4 border-l border-gray-200">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">
                                Administrador
                            </p>
                            <p className="text-xs text-gray-500">{adminEmail}</p>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-amber-500 flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                        </div>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        aria-label="Cerrar sesión"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Salir</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
