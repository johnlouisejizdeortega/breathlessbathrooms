import { useState } from 'react';

const steps = [
    {
        name: 'Initial Consultation',
        detail: 'We visit your home to discuss your vision, assess the space, and understand your budget. No pressure — just an honest conversation about what\'s possible.',
    },
    {
        name: 'Design & Planning',
        detail: 'We produce a detailed design plan including layout, materials, fixture choices, and a fixed-price quote. You approve every detail before any work begins.',
    },
    {
        name: 'Preparation & Demolition',
        detail: 'Our team protects your home, carefully removes the existing bathroom, and prepares the space — checking pipework, drainage, and structural integrity.',
    },
    {
        name: 'First Fix — Plumbing & Electrics',
        detail: 'All concealed plumbing, waste runs, and electrical wiring are installed and tested to building regulations before any walls are enclosed.',
    },
    {
        name: 'Waterproofing & Tiling',
        detail: 'We apply tanking membrane to all wet areas, then lay your chosen tiles with precision — ensuring perfectly level surfaces and tight, consistent grout lines.',
    },
    {
        name: 'Second Fix — Fixtures & Fittings',
        detail: 'Sanitaryware, brassware, shower enclosures, vanity units, and accessories are installed and connected. Every item is set level, plumb, and sealed correctly.',
    },
    {
        name: 'Plastering & Decoration',
        detail: 'Any newly plastered surfaces are skimmed to a flawless finish, ready for your chosen decoration. We leave the space clean and dust-free.',
    },
    {
        name: 'Final Inspection & Sign-off',
        detail: 'We walk through the completed bathroom with you, address any final details, and provide you with a written guarantee on all workmanship.',
    },
];

export default function MachineParkSection() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section id="process" style={{ backgroundColor: '#F8F8F8', padding: '120px 48px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48 }}>
                    <span style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>3.0</span>
                    <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 80px', alignItems: 'start' }}>
                    <div>
                        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1A1A1A', margin: '0 0 24px', lineHeight: 1.15 }}>
                            Our Process
                        </h2>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.9rem', color: 'rgba(26,26,26,0.5)', lineHeight: 1.75, margin: 0, maxWidth: 400 }}>
                            From your first call to the final walk-through, we manage every stage with clear communication, minimal disruption, and zero hidden costs.
                        </p>
                    </div>

                    <div>
                        {steps.map((step, i) => (
                            <div key={step.name} style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                                <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', color: '#1A1A1A', transition: 'color 0.2s' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 10, color: 'rgba(26,26,26,0.3)', letterSpacing: '0.1em', minWidth: 24 }}>0{i + 1}</span>
                                        <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.04em', color: open === i ? '#000000' : '#1A1A1A' }}>{step.name}</span>
                                    </div>
                                    <span style={{ fontSize: 18, fontWeight: 300, lineHeight: 1, display: 'inline-block', transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.25s', flexShrink: 0, marginLeft: 16 }}>+</span>
                                </button>
                                <div style={{ maxHeight: open === i ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease' }}>
                                    <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, color: 'rgba(26,26,26,0.6)', lineHeight: 1.8, margin: '0 0 24px 40px' }}>{step.detail}</p>
                                </div>
                            </div>
                        ))}
                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }} />
                    </div>
                </div>
            </div>
        </section>
    );
}
