import { useEffect, useRef, useState } from 'react';

const competencies = [
    {
        title: 'Bathroom Installations',
        subtitle: 'Effortless Elegance',
        body: 'A professional bathroom installation enhances both the style and functionality of your space, creating a luxurious retreat in your home. We manage every step of the process, from expert plumbing and tiling to flawless plastering and finishing touches.',
    },
    {
        title: 'Wet Room Installations',
        subtitle: 'Seamless Comfort',
        body: 'We design and install high-quality wet rooms with expert plumbing, tiling, and drainage, ensuring a seamless and durable finish. Perfect for both luxury and practicality, our wet rooms combine elegance with easy maintenance.',
    },
    {
        title: 'Mobility Room Installations',
        subtitle: 'Accessible Luxury',
        body: 'A mobility room installation provides a safe, accessible, and comfortable bathroom tailored to your needs. We design and install mobility-friendly spaces with carefully placed grab rails, walk-in showers, and non-slip flooring to enhance independence and ease of use.',
    },
];

function useInView(threshold = 0.15) {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return { ref, inView };
}

function Card({ title, subtitle, body, index }: { title: string; subtitle: string; body: string; index: number }) {
    const { ref, inView } = useInView(0.1);
    return (
        <div ref={ref} style={{
            padding: '48px 40px',
            borderTop: '1px solid rgba(0,0,0,0.1)',
            transition: `opacity 0.7s ease ${index * 0.12}s, transform 0.7s ease ${index * 0.12}s`,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(28px)',
        }}>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.05rem', fontWeight: 600, color: '#1A1A1A', margin: '0 0 8px', letterSpacing: '0.01em' }}>{title}</h3>
            <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.75rem', fontWeight: 500, color: 'rgba(26,26,26,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 20px' }}>{subtitle}</p>
            <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.875rem', lineHeight: 1.8, color: 'rgba(26,26,26,0.55)', margin: 0 }}>{body}</p>
        </div>
    );
}

export default function CompetenciesSection() {
    return (
        <section style={{ backgroundColor: '#FFFFFF', padding: '0 48px 120px' }}>
            <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0 40px' }}>
                    {competencies.map((c, i) => <Card key={c.title} title={c.title} subtitle={c.subtitle} body={c.body} index={i} />)}
                </div>
            </div>
        </section>
    );
}
