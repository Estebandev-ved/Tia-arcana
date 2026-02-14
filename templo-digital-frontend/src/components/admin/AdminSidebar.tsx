'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Settings,
    Star,
    Tag,
    FileText,
    Calendar,
    ChevronLeft,
    ChevronRight,
    Users
} from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Disponibilidad', href: '/admin/disponibilidad', icon: Calendar }, // Nuevo Phase 2
    { name: 'Usuarios', href: '/admin/usuarios', icon: Users }, // Nuevo CRM
    { name: 'Servicios', href: '/admin/servicios', icon: Settings },
    { name: 'Testimonios', href: '/admin/testimonios', icon: Star },
    { name: 'Cupones', href: '/admin/cupones', icon: Tag },
    { name: 'Recursos', href: '/admin/recursos', icon: FileText },
    { name: 'Citas', href: '/admin/citas', icon: Calendar },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside
            className={`bg-gray-900 text-white transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'
                }`}
        >
            {/* Logo y Toggle */}
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
                {!isCollapsed && (
                    <h2 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-amber-400 bg-clip-text text-transparent">
                        La Tía Arcana
                    </h2>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
                    aria-label={isCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
                >
                    {isCollapsed ? (
                        <ChevronRight className="w-5 h-5" />
                    ) : (
                        <ChevronLeft className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Navegación */}
            <nav id="sidebar-nav" className="p-4 space-y-2">
                {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/50'
                                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                }`}
                            title={isCollapsed ? item.name : undefined}
                        >
                            <Icon className="w-5 h-5 flex-shrink-0" />
                            {!isCollapsed && (
                                <span className="font-medium">{item.name}</span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            {!isCollapsed && (
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
                    <p className="text-xs text-gray-400 text-center">
                        Panel de Administración
                    </p>
                </div>
            )}
        </aside>
    );
}
