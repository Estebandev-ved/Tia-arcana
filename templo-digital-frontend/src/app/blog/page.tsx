'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPost {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
    image: string;
}

const blogPosts: BlogPost[] = [
    {
        id: 1,
        slug: 'como-limpiar-energia-hogar',
        title: 'Cómo Limpiar la Energía de tu Hogar',
        excerpt: 'Descubre rituales sencillos para purificar la energía de tu espacio y crear un ambiente de armonía y paz.',
        category: 'Rituales',
        date: '15 Enero 2026',
        readTime: '5 min',
        image: '/blog/limpieza-hogar.jpg',
    },
    {
        id: 2,
        slug: 'significado-cartas-tarot-amor',
        title: 'El Significado de las Cartas del Tarot en el Amor',
        excerpt: 'Una guía completa sobre cómo interpretar las cartas del tarot cuando se trata de asuntos del corazón.',
        category: 'Tarot',
        date: '10 Enero 2026',
        readTime: '8 min',
        image: '/blog/tarot-amor.jpg',
    },
    {
        id: 3,
        slug: 'meditacion-luna-llena',
        title: 'Ritual de Meditación para Luna Llena',
        excerpt: 'Aprovecha la poderosa energía de la luna llena con esta meditación guiada para manifestar tus deseos.',
        category: 'Meditación',
        date: '5 Enero 2026',
        readTime: '4 min',
        image: '/blog/luna-llena.jpg',
    },
    {
        id: 4,
        slug: 'cristales-proteccion-energia',
        title: 'Los Mejores Cristales para Protección Energética',
        excerpt: 'Conoce los cristales más poderosos para protegerte de energías negativas y cómo activarlos.',
        category: 'Cristales',
        date: '28 Diciembre 2025',
        readTime: '6 min',
        image: '/blog/cristales.jpg',
    },
    {
        id: 5,
        slug: 'atraer-abundancia-ritual',
        title: 'Ritual para Atraer Abundancia en el Nuevo Año',
        excerpt: 'Un poderoso ritual de prosperidad para iniciar el año atrayendo riqueza y oportunidades a tu vida.',
        category: 'Rituales',
        date: '20 Diciembre 2025',
        readTime: '7 min',
        image: '/blog/abundancia.jpg',
    },
    {
        id: 6,
        slug: 'sanar-corazon-roto',
        title: 'Cómo Sanar un Corazón Roto: Guía Espiritual',
        excerpt: 'Técnicas y rituales para cerrar ciclos emocionales y abrirte a nuevas experiencias de amor.',
        category: 'Sanación',
        date: '15 Diciembre 2025',
        readTime: '10 min',
        image: '/blog/sanacion.jpg',
    },
];

const categories = ['Todos', 'Rituales', 'Tarot', 'Meditación', 'Cristales', 'Sanación'];

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState('Todos');

    const filteredPosts = activeCategory === 'Todos'
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory);

    return (
        <>
            {/* Hero */}
            <section className="py-16 px-4 bg-mystic-gradient relative">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
                        Blog Espiritual
                    </h1>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">
                        Conocimiento ancestral, rituales prácticos y guías espirituales
                        para tu camino de transformación.
                    </p>
                </div>
            </section>

            {/* Blog Content */}
            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-6xl mx-auto">
                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-5 py-2 rounded-full transition-all ${activeCategory === category
                                        ? 'bg-accent-gold text-secondary font-semibold'
                                        : 'bg-primary text-text-muted hover:bg-primary-light hover:text-text-light'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post) => (
                            <article key={post.id} className="card-mystic overflow-hidden group">
                                {/* Image */}
                                <div className="relative h-48 bg-primary-light">
                                    <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/30 to-accent-fuchsia/30 flex items-center justify-center">
                                        <span className="text-6xl">
                                            {post.category === 'Rituales' ? '🕯️' :
                                                post.category === 'Tarot' ? '🔮' :
                                                    post.category === 'Meditación' ? '🧘' :
                                                        post.category === 'Cristales' ? '💎' : '✨'}
                                        </span>
                                    </div>
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-accent-gold text-secondary text-xs font-semibold px-3 py-1 rounded-full">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-4 text-text-muted text-sm mb-3">
                                        <span>{post.date}</span>
                                        <span>•</span>
                                        <span>{post.readTime} de lectura</span>
                                    </div>

                                    <h2 className="font-serif text-xl text-accent-gold mb-3 group-hover:text-accent-gold-light transition-colors">
                                        {post.title}
                                    </h2>

                                    <p className="text-text-muted text-sm mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="text-accent-purple hover:text-accent-fuchsia transition-colors inline-flex items-center gap-2"
                                    >
                                        Leer más →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Newsletter CTA */}
                    <div className="mt-16 card-mystic p-8 text-center bg-gradient-to-r from-primary to-primary-light">
                        <h3 className="font-serif text-2xl text-accent-gold mb-4">
                            📧 Recibe Sabiduría en tu Correo
                        </h3>
                        <p className="text-text-muted mb-6 max-w-xl mx-auto">
                            Suscríbete a nuestra newsletter semanal y recibe rituales exclusivos,
                            tips espirituales y ofertas especiales.
                        </p>
                        <Link href="/#lead-magnet" className="btn-gold inline-block">
                            Suscribirme Gratis
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
