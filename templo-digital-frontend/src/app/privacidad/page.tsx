import Link from 'next/link';

export default function PrivacidadPage() {
    return (
        <>
            <section className="py-16 px-4 bg-mystic-gradient relative">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="font-serif text-4xl md:text-5xl text-accent-gold text-center mb-4">
                        Política de Privacidad
                    </h1>
                    <p className="text-text-muted text-center">
                        Última actualización: Enero 2026
                    </p>
                </div>
            </section>

            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-4xl mx-auto prose prose-invert prose-gold">
                    <div className="card-mystic p-8 space-y-8">

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">1. Información que Recopilamos</h2>
                            <p className="text-text-light mb-4">
                                En La Tía Arcana, recopilamos la siguiente información cuando utilizas nuestros servicios:
                            </p>
                            <ul className="text-text-muted space-y-2 list-disc pl-6">
                                <li>Información de contacto (nombre, correo electrónico, teléfono)</li>
                                <li>Información de pago (procesada de forma segura por terceros)</li>
                                <li>Historial de citas y servicios adquiridos</li>
                                <li>Contenido de las sesiones (si optas por grabarlas)</li>
                                <li>Información técnica (dirección IP, tipo de navegador)</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">2. Uso de la Información</h2>
                            <p className="text-text-light mb-4">
                                Utilizamos tu información para:
                            </p>
                            <ul className="text-text-muted space-y-2 list-disc pl-6">
                                <li>Procesar y gestionar tus reservas de sesiones</li>
                                <li>Enviarte confirmaciones y recordatorios de citas</li>
                                <li>Proporcionarte acceso a grabaciones y materiales exclusivos</li>
                                <li>Enviarte comunicaciones relacionadas con nuestros servicios (con tu consentimiento)</li>
                                <li>Mejorar nuestros servicios y experiencia de usuario</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">3. Protección de Datos</h2>
                            <p className="text-text-muted">
                                Implementamos medidas de seguridad técnicas y organizativas para proteger tu información
                                personal, incluyendo encriptación SSL, acceso restringido a datos personales y
                                almacenamiento seguro en servidores protegidos.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">4. Confidencialidad de las Sesiones</h2>
                            <p className="text-text-muted">
                                Todo lo compartido durante nuestras sesiones de orientación espiritual es estrictamente
                                confidencial. No compartiremos, venderemos ni divulgaremos el contenido de tus sesiones
                                a terceros bajo ninguna circunstancia, excepto cuando sea requerido por ley.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">5. Cookies y Tecnologías Similares</h2>
                            <p className="text-text-muted">
                                Utilizamos cookies para mejorar tu experiencia de navegación, recordar tus preferencias
                                y analizar el tráfico del sitio. Puedes configurar tu navegador para rechazar cookies,
                                aunque esto puede afectar la funcionalidad del sitio.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">6. Tus Derechos</h2>
                            <p className="text-text-light mb-4">
                                Tienes derecho a:
                            </p>
                            <ul className="text-text-muted space-y-2 list-disc pl-6">
                                <li>Acceder a tus datos personales</li>
                                <li>Rectificar información incorrecta</li>
                                <li>Solicitar la eliminación de tus datos</li>
                                <li>Oponerte al procesamiento de tus datos</li>
                                <li>Retirar tu consentimiento en cualquier momento</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">7. Contacto</h2>
                            <p className="text-text-muted">
                                Para cualquier consulta sobre esta política o para ejercer tus derechos,
                                puedes contactarnos en:{' '}
                                <a href="mailto:privacidad@latiarcana.com" className="text-accent-gold hover:underline">
                                    privacidad@latiarcana.com
                                </a>
                            </p>
                        </div>

                    </div>

                    <div className="text-center mt-8">
                        <Link href="/" className="text-accent-gold hover:underline">
                            ← Volver al inicio
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
