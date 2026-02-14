'use client';

import { useState } from 'react';
import Link from 'next/link';

interface FAQItem {
    question: string;
    answer: string;
    category: string;
}

const faqs: FAQItem[] = [
    // Servicios
    {
        question: "¿Cómo funcionan las sesiones de orientación espiritual?",
        answer: "Las sesiones se realizan por videollamada a través de Google Meet o Zoom. Después de agendar, recibirás un enlace de conexión. Durante la sesión, utilizo diferentes herramientas como el tarot, lectura de energías e intuición para brindarte la orientación que necesitas.",
        category: "servicios"
    },
    {
        question: "¿Cuánto dura cada sesión?",
        answer: "La duración depende del servicio que elijas. Las sesiones de Armonización de Relaciones duran aproximadamente 60 minutos, mientras que las Orientaciones Personales duran 45 minutos. Al agendar, verás la duración específica de cada servicio.",
        category: "servicios"
    },
    {
        question: "¿Puedo grabar la sesión?",
        answer: "¡Sí! Ofrecemos la opción de adquirir la grabación de tu sesión por un costo adicional de $15.000 COP. Así podrás revisar los mensajes y consejos cuando lo necesites.",
        category: "servicios"
    },
    {
        question: "¿Las sesiones son confidenciales?",
        answer: "Absolutamente. Todo lo que compartas durante nuestras sesiones es completamente confidencial. Tu privacidad y confianza son sagradas para mí.",
        category: "servicios"
    },

    // Pagos
    {
        question: "¿Cuáles son los métodos de pago?",
        answer: "Aceptamos pagos a través de PSE (transferencia bancaria), tarjetas de crédito/débito (Visa, Mastercard), y Nequi. El pago se realiza de forma segura antes de la sesión.",
        category: "pagos"
    },
    {
        question: "¿Puedo obtener un reembolso si cancelo?",
        answer: "Puedes cancelar o reprogramar tu cita hasta 24 horas antes sin costo. Las cancelaciones con menos de 24 horas de anticipación no son reembolsables, pero puedes reprogramar una vez.",
        category: "pagos"
    },
    {
        question: "¿Los precios incluyen IVA?",
        answer: "Sí, todos los precios mostrados en la página son precios finales e incluyen todos los impuestos aplicables.",
        category: "pagos"
    },

    // Reservas
    {
        question: "¿Cómo agendo una cita?",
        answer: "Puedes agendar directamente en nuestra página web. Selecciona el servicio que deseas, elige la fecha y hora disponible que te convenga, y completa el pago. Recibirás una confirmación por email con todos los detalles.",
        category: "reservas"
    },
    {
        question: "¿Con cuánta anticipación debo agendar?",
        answer: "Te recomiendo agendar con al menos 48 horas de anticipación para asegurar disponibilidad. Para fechas especiales o fin de semana, es mejor agendar con una semana de anticipación.",
        category: "reservas"
    },
    {
        question: "¿Qué pasa si tengo problemas técnicos durante la sesión?",
        answer: "Si tienes problemas de conexión, comunícate inmediatamente por WhatsApp. Haremos todo lo posible por reconectarnos o reprogramar sin costo adicional si el problema persiste.",
        category: "reservas"
    },

    // General
    {
        question: "¿Necesito preparar algo antes de la sesión?",
        answer: "Te recomiendo estar en un lugar tranquilo donde no te interrumpan, tener buena conexión a internet, y tener a mano papel y lápiz para tomar notas. También es útil pensar en las preguntas o temas que quieres abordar.",
        category: "general"
    },
    {
        question: "¿Las sesiones funcionan si no creo en el tarot?",
        answer: "Las sesiones funcionan mejor cuando hay apertura, pero no requieren una creencia específica. Muchas personas escépticas han encontrado valor en las perspectivas y reflexiones que emergen durante nuestras conversaciones.",
        category: "general"
    },
    {
        question: "¿Puedo regalar una sesión a alguien?",
        answer: "¡Claro! Contáctanos por WhatsApp para coordinar la compra de una tarjeta de regalo personalizada que podrás entregar a esa persona especial.",
        category: "general"
    }
];

const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'servicios', name: 'Servicios' },
    { id: 'pagos', name: 'Pagos' },
    { id: 'reservas', name: 'Reservas' },
    { id: 'general', name: 'General' },
];

export default function FAQPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const filteredFaqs = activeCategory === 'all'
        ? faqs
        : faqs.filter(faq => faq.category === activeCategory);

    return (
        <>
            {/* Hero */}
            <section className="py-16 px-4 bg-mystic-gradient relative">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
                        Preguntas Frecuentes
                    </h1>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">
                        Encuentra respuestas a las dudas más comunes sobre nuestros servicios,
                        métodos de pago y proceso de reserva.
                    </p>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-4xl mx-auto">
                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-5 py-2 rounded-full transition-all ${activeCategory === category.id
                                        ? 'bg-accent-gold text-secondary font-semibold'
                                        : 'bg-primary text-text-muted hover:bg-primary-light hover:text-text-light'
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* FAQ Items */}
                    <div className="space-y-4">
                        {filteredFaqs.map((faq, index) => (
                            <div
                                key={index}
                                className="card-mystic overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full p-6 text-left flex justify-between items-center gap-4"
                                >
                                    <h3 className="font-serif text-lg text-accent-gold">
                                        {faq.question}
                                    </h3>
                                    <span className={`text-accent-purple text-2xl transition-transform ${openIndex === index ? 'rotate-45' : ''
                                        }`}>
                                        +
                                    </span>
                                </button>

                                {openIndex === index && (
                                    <div className="px-6 pb-6 text-text-muted animate-fadeIn">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-16 px-4 bg-primary text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="font-serif text-2xl md:text-3xl text-accent-gold mb-4">
                        ¿No encontraste tu respuesta?
                    </h2>
                    <p className="text-text-muted mb-8">
                        Estoy aquí para ayudarte. Contáctame directamente y resolveremos
                        todas tus dudas.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contacto" className="btn-gold">
                            Enviar Mensaje
                        </Link>
                        <a
                            href="https://wa.me/573001234567"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-silver"
                        >
                            WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
