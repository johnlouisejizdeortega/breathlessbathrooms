import { useEffect, useRef, useState } from 'react';

const images = [
    'https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782152866/Gemini_Generated_Image_ucyc8pucyc8pucyc_the8xk.png',
    'https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782152866/Gemini_Generated_Image_l32pcwl32pcwl32p_m4ogf1.png',
    'https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782152866/Gemini_Generated_Image_gjg4rzgjg4rzgjg4_arev26.png',
];

export default function TelkomHero() {
    const heroRef = useRef<HTMLElement>(null);
    const [current, setCurrent] = useState(0);
    const [prev, setPrev] = useState<number | null>(null);
    const [fading, setFading] = useState(false);

    // Auto-rotate every 5 seconds
    useEffect(() => {
        const id = setInterval(() => {
            setPrev(c => { setCurrent(n => (n + 1) % images.length); return null; });
            setFading(true);
            setTimeout(() => setFading(false), 900);
        }, 5000);
        return () => clearInterval(id);
    }, []);

    const goTo = (index: number) => {
        if (index === current) return;
        setPrev(current);
        setCurrent(index);
        setFading(true);
        setTimeout(() => setFading(false), 900);
    };

    // Parallax on mouse move
    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            if (!heroRef.current) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 6;
            const bg = heroRef.current.querySelector('.hero-bg-active') as HTMLElement;
            if (bg) bg.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
        };
        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    return (
        <section ref={heroRef} id="header" style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#111', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            {/* Background images */}
            {images.map((src, i) => (
                <div key={src} className={i === current ? 'hero-bg-active' : ''} style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(${src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: 'scale(1.08)',
                    transition: 'opacity 0.9s ease, transform 0.6s ease',
                    opacity: i === current ? 1 : 0,
                    pointerEvents: 'none',
                }} />
            ))}

            {/* Dark overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.65) 100%)', zIndex: 1, pointerEvents: 'none' }} />

            {/* Corner frames */}
            {[
                { top: 116, left: 48 },
                { top: 116, right: 48 },
                { bottom: 112, left: 48 },
                { bottom: 112, right: 48 },
            ].map((pos, i) => (
                <div key={i} style={{ position: 'absolute', width: 40, height: 40, zIndex: 2, ...pos, pointerEvents: 'none' }}>
                    <div style={{ position: 'absolute', top: 'top' in pos ? 0 : undefined, bottom: 'bottom' in pos ? 0 : undefined, left: 'left' in pos ? 0 : undefined, right: 'right' in pos ? 0 : undefined, width: 20, height: 1.5, backgroundColor: '#FFFFFF', opacity: 0.4 }} />
                    <div style={{ position: 'absolute', top: 'top' in pos ? 0 : undefined, bottom: 'bottom' in pos ? 0 : undefined, left: 'left' in pos ? 0 : undefined, right: 'right' in pos ? 0 : undefined, width: 1.5, height: 20, backgroundColor: '#FFFFFF', opacity: 0.4 }} />
                </div>
            ))}

            {/* Hero content */}
            <div style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '148px 48px 48px' }}>
                <div style={{ maxWidth: 640 }}>
                    <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', margin: '0 0 28px' }}>Premium Bathroom Specialists</p>
                    <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(2.4rem, 5vw, 4rem)', lineHeight: 1.12, color: '#FFFFFF', margin: 0, letterSpacing: '-0.01em' }}>
                        Your bathroom,<br />
                        <span style={{ color: '#FFFFFF' }}>beautifully</span>{' '}
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>transformed.</span>
                    </h1>
                    <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '1rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.65)', marginTop: 28, maxWidth: 440 }}>
                        We design and install stunning bathrooms, wet rooms, and mobility spaces — managing every detail from plumbing and tiling to plastering and finishing touches.
                    </p>
                    <div style={{ display: 'flex', gap: 20, marginTop: 48, flexWrap: 'wrap' }}>
                        <a href="#contact" style={{ backgroundColor: '#FFFFFF', color: '#000000', padding: '14px 32px', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase', fontWeight: 600, transition: 'opacity 0.2s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.85')}
                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}>
                            Get a Free Quote
                        </a>
                        <a href="#our-work" style={{ backgroundColor: 'transparent', color: '#FFFFFF', padding: '14px 32px', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase', fontWeight: 500, border: '1px solid rgba(255,255,255,0.4)', transition: 'border-color 0.2s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.9)')}
                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.4)')}>
                            View Our Work
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.15)', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {images.map((_, i) => (
                            <button key={i} onClick={() => goTo(i)} style={{ width: i === current ? 28 : 8, height: 2, backgroundColor: i === current ? '#FFFFFF' : 'rgba(255,255,255,0.35)', border: 'none', cursor: 'pointer', padding: 0, transition: 'width 0.4s ease, background-color 0.3s ease' }} />
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 40 }}>
                        {['Quality Craftsmanship', 'Fully Managed', 'Guaranteed Finish'].map((pillar) => (
                            <span key={pillar} style={{ fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                                {pillar}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
