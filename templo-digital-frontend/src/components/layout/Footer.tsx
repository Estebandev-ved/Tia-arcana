import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-secondary border-t border-mystic/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="relative w-16 h-16">
                                <Image
                                    src="/logosinfondo.png"
                                    alt="La Tía Arcana"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-serif text-xl font-semibold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                                La Tía Arcana
                            </span>
                        </div>
                        <p className="text-text-muted mb-4 max-w-md">
                            Guía espiritual y consejera energética. Descubre tu camino hacia la
                            armonía interior con sesiones personalizadas de orientación y bienestar.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-serif text-accent-gold mb-4">Servicios</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/servicios" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Ver Todos los Servicios
                                </Link>
                            </li>
                            <li>
                                <Link href="/servicios" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Agendar Cita
                                </Link>
                            </li>
                            <li>
                                <Link href="/testimonios" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Testimonios
                                </Link>
                            </li>
                            <li>
                                <Link href="/faq" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Preguntas Frecuentes
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-serif text-accent-gold mb-4">Recursos</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/blog" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Blog Espiritual
                                </Link>
                            </li>
                            <li>
                                <Link href="/sobre-mi" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Sobre Mí
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacto" className="text-text-muted hover:text-accent-gold transition-colors">
                                    Contacto
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-serif text-accent-gold mb-4">Legal</h4>
                        <ul className="space-y-2 text-text-muted">
                            <li>contacto@tiaarcana.com</li>
                            <li>
                                <Link href="/terminos" className="hover:text-accent-gold transition-colors">
                                    Términos y Condiciones
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacidad" className="hover:text-accent-gold transition-colors">
                                    Política de Privacidad
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Legal Disclaimer */}
                <div className="mt-8 pt-8 border-t border-border-subtle">
                    <p className="text-text-muted text-xs text-center max-w-3xl mx-auto">
                        <strong>Aviso Legal:</strong> Los servicios de orientación espiritual ofrecidos tienen
                        fines de entretenimiento y bienestar personal. Los resultados pueden variar según cada
                        persona. No sustituyen asesoría médica, legal o financiera profesional. Al utilizar
                        nuestros servicios, aceptas que las decisiones tomadas son de tu exclusiva responsabilidad.
                    </p>
                </div>

                {/* Copyright */}
                <div className="mt-6 text-center text-text-muted text-sm">
                    <p>© {currentYear} Tía Arcana. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
