export interface TourStep {
    target: string;
    title: string;
    content: string;
    position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

export const tourSteps: Record<string, TourStep[]> = {
    'servicios': [
        {
            target: 'body', // General intro
            title: 'Bienvenida a los Servicios',
            content: 'Aquí puedes explorar todas las sesiones de orientación y bienestar que ofrezco. ¿Te gustaría que te muestre cómo funciona?',
            position: 'center'
        },
        {
            target: '#tour-filters',
            title: 'Filtra por Categoría',
            content: 'Usa estos botones para ver solo los servicios que te interesan, como "Relaciones" o "Prosperidad".',
            position: 'bottom'
        },
        {
            target: '#tour-service-card',
            title: 'Detalles del Servicio',
            content: 'Cada tarjeta muestra el precio y una descripción. Haz clic en "Reservar Sesión" para elegir tu horario.',
            position: 'top'
        }
    ],
    'reservar': [
        {
            target: '#tour-calendar',
            title: 'Elige tu Fecha',
            content: 'Primero, selecciona en el calendario el día que prefieras para tu sesión.',
            position: 'right'
        },
        {
            target: '#tour-time-slots',
            title: 'Selecciona la Hora',
            content: 'Una vez elijas el día, aparecerán las horas disponibles aquí. Haz clic en la que más te convenga.',
            position: 'top'
        },
        {
            target: '#tour-user-form',
            title: 'Tus Datos',
            content: 'Escribe tu nombre y correo para que pueda contactarte y enviarte los detalles de la sesión.',
            position: 'top'
        },
        {
            target: '#tour-submit-btn',
            title: 'Confirmar',
            content: 'Finalmente, haz clic aquí para confirmar tu reserva. ¡Es así de fácil!',
            position: 'top'
        }
    ]
};
