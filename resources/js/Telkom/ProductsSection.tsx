import { useState } from 'react';

const categories = ['All Projects', 'Bathrooms', 'Wet Rooms', 'Mobility Rooms'] as const;
type Category = typeof categories[number];

const projectCounts: Record<Category, number> = { 'All Projects': 12, Bathrooms: 6, 'Wet Rooms': 4, 'Mobility Rooms': 2 };

function GalleryGrid({ count }: { count: number }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginTop: 40 }}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} style={{ aspectRatio: '4/3', backgroundColor: '#EEEEEE', border: '1px solid rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.3)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)')}>
                    <span style={{ color: 'rgba(26,26,26,0.2)', fontSize: 11, fontFamily: 'Roboto, sans-serif', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Project {i + 1}</span>
                </div>
            ))}
        </div>
    );
}

export default function ProductsSection() {
    const [active, setActive] = useState<Category>('All Projects');

    return (
        <section id="our-work" style={{ backgroundColor: '#FFFFFF', padding: '120px 48px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48 }}>
                    <span style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>2.0</span>
                    <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 32 }}>
                    <div>
                        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1A1A1A', margin: 0, lineHeight: 1.15 }}>
                            Our Work
                        </h2>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.9rem', color: 'rgba(26,26,26,0.5)', marginTop: 16, maxWidth: 480, lineHeight: 1.75 }}>
                            Every project reflects our commitment to quality. Browse a selection of completed installations across bathrooms, wet rooms, and mobility spaces.
                        </p>
                    </div>

                    <a href="#contact" style={{ backgroundColor: 'transparent', border: '1px solid rgba(0,0,0,0.25)', color: '#1A1A1A', padding: '14px 28px', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap', transition: 'border-color 0.2s' }}
                        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = '#000000')}
                        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,0,0,0.25)')}>
                        Start Your Project
                    </a>
                </div>

                <div style={{ display: 'flex', gap: 0, marginTop: 48, borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                    {categories.map(cat => (
                        <button key={cat} onClick={() => setActive(cat)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '14px 24px', fontFamily: 'Roboto, sans-serif', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: active === cat ? '#000000' : 'rgba(26,26,26,0.4)', borderBottom: `2px solid ${active === cat ? '#000000' : 'transparent'}`, marginBottom: -1, transition: 'color 0.2s', fontWeight: active === cat ? 500 : 400 }}>
                            {cat}
                        </button>
                    ))}
                </div>

                <GalleryGrid count={projectCounts[active]} />
            </div>
        </section>
    );
}
