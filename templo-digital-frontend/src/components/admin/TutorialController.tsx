'use client';

import { useEffect, useRef } from 'react';
import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { usePathname } from 'next/navigation';

interface TutorialControllerProps {
    isActive: boolean;
    onClose: () => void;
}

export default function TutorialController({ isActive, onClose }: TutorialControllerProps) {
    const driverObj = useRef<any>(null);
    const pathname = usePathname();

    useEffect(() => {
        if (!isActive) return;

        let steps: any[] = [];

        if (pathname === '/admin') {
            steps = [
                {
                    element: '#welcome-banner',
                    popover: {
                        title: '✨ ¡Bienvenida al Templo Digital!',
                        description: 'Este es tu centro de comando. Aquí verás un resumen mágico de cómo fluye tu negocio hoy.',
                        side: 'bottom',
                        align: 'start'
                    }
                },
                {
                    element: '#stats-grid',
                    popover: {
                        title: '📊 El Pulso del Negocio',
                        description: 'Tus números sagrados: usuarios nuevos, ventas del mes e ingresos. ¡Para que sepas dónde enfocar tu energía!',
                        side: 'bottom',
                        align: 'start'
                    }
                },
                {
                    element: '#quick-actions',
                    popover: {
                        title: '⚡ Varita Mágica (Acciones Rápidas)',
                        description: 'Botones directos para crear cupones, ver testimonios o añadir servicios sin dar vueltas.',
                        side: 'top',
                        align: 'start'
                    }
                },
                {
                    // Intentamos seleccionar el enlace de usuarios por su href
                    element: 'a[href="/admin/usuarios"]',
                    popover: {
                        title: '👥 Expediente Espiritual (CRM)',
                        description: '¡NUEVO! Aquí vive la memoria de tus clientes. Entra para ver su historial completo y tus NOTAS PRIVADAS sobre ellos.',
                        side: 'right',
                        align: 'center'
                    }
                },
                {
                    element: 'a[href="/admin/disponibilidad"]',
                    popover: {
                        title: '📅 Tu Tiempo, Tus Reglas',
                        description: '¡NUEVO! ¿Necesitas vacaciones? Aquí puedes bloquear días enteros para que nadie pueda reservar. Tu descanso es sagrado.',
                        side: 'right',
                        align: 'center'
                    }
                }
            ];
        } else if (pathname === '/admin/usuarios') {
            steps = [
                {
                    element: 'h1', // Header principal
                    popover: {
                        title: '👥 Tus Queridos Clientes',
                        description: 'Aquí están todas las almas que han llegado a ti. Puedes buscarlos por nombre o correo.',
                        side: 'bottom'
                    }
                },
                {
                    element: 'table', // La tabla de usuarios
                    popover: {
                        title: '📜 El Listado',
                        description: 'Haz clic en "Ver Detalles" (el ojito 👁️ / botón) en cualquier usuario para abrir su Expediente Espiritual completo.',
                        side: 'top'
                    }
                }
            ];
        } else if (pathname === '/admin/disponibilidad') {
            steps = [
                {
                    element: 'h1',
                    popover: {
                        title: '⏳ Dueña del Tiempo',
                        description: 'En este calendario mandas tú. Configura cuándo estás disponible para el mundo.',
                        side: 'bottom'
                    }
                },
                {
                    element: '.grid-cols-7', // Grilla de calendario
                    popover: {
                        title: '🗓️ El Calendario Mágico',
                        description: 'Es muy fácil: <br/>1. Haz clic en un día para 🔴 <b>BLOQUEARLO</b>.<br/>2. Haz clic de nuevo para ⚪ <b>LIBERARLO</b>.<br/>¡Así de simple!',
                        side: 'top'
                    }
                }
            ];
        } else {
            // Default generic step
            steps = [
                {
                    element: '#sidebar-nav',
                    popover: {
                        title: '🧭 Navegación',
                        description: 'Usa el menú para viajar entre las diferentes secciones de tu Templo Digital.',
                        side: 'right'
                    }
                }
            ];
        }

        // Configuración común
        driverObj.current = driver({
            showProgress: true,
            animate: true,
            allowClose: true,
            overlayColor: '#2e1065', // dark purple
            overlayOpacity: 0.8,
            steps: steps,
            onDestroyed: () => {
                onClose();
            },
            onCloseClick: () => {
                onClose();
            }
        });

        driverObj.current.drive();

        return () => {
            if (driverObj.current) {
                driverObj.current.destroy();
            }
        };
    }, [isActive, onClose, pathname]);

    return null;
}
