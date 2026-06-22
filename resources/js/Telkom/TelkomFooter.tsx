export default function TelkomFooter() {
    return (
        <footer id="contact" style={{ backgroundColor: '#F0F0F0', borderTop: '1px solid rgba(0,0,0,0.08)', padding: '80px 48px 48px' }}>
            <div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '48px 60px', marginBottom: 64 }}>

                    <div>
                        <div style={{ color: 'rgba(26,26,26,0.35)', fontFamily: 'Roboto, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Company</div>
                        <img src="https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782152985/75aed573-c2c0-441b-87e5-b1327e24396e_rupypn.svg" alt="Breathless Bathrooms" style={{ height: 64, width: 'auto', display: 'block', marginBottom: 20 }} />
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, lineHeight: 1.9, color: 'rgba(26,26,26,0.7)', margin: 0 }}>
                            Premium Bathroom Installations<br />
                            Serving homeowners across the region<br />
                            Fully insured &amp; Gas Safe Registered
                        </p>
                    </div>

                    <div>
                        <div style={{ color: 'rgba(26,26,26,0.35)', fontFamily: 'Roboto, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Contact</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                { label: 'Phone', value: '0800 000 0000', href: 'tel:08000000000' },
                                { label: 'Email', value: 'hello@breathlessbathrooms.co.uk', href: 'mailto:hello@breathlessbathrooms.co.uk' },
                                { label: 'Hours', value: 'Mon – Fri: 8am – 6pm', href: null },
                            ].map(c => (
                                <div key={c.label}>
                                    <div style={{ fontFamily: 'Roboto, sans-serif', fontSize: 10, color: 'rgba(26,26,26,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{c.label}</div>
                                    {c.href ? (
                                        <a href={c.href} style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, color: 'rgba(26,26,26,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
                                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#000000')}
                                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,26,0.7)')}
                                        >{c.value}</a>
                                    ) : (
                                        <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, color: 'rgba(26,26,26,0.7)' }}>{c.value}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div style={{ color: 'rgba(26,26,26,0.35)', fontFamily: 'Roboto, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Navigation</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {[
                                { nr: '1.0', label: 'Services', href: '#services' },
                                { nr: '2.0', label: 'Our Work', href: '#our-work' },
                                { nr: '3.0', label: 'Process', href: '#process' },
                                { nr: '4.0', label: 'Why Us', href: '#why-us' },
                                { nr: '5.0', label: 'About', href: '#about' },
                            ].map(l => (
                                <a key={l.nr} href={l.href} style={{ display: 'flex', gap: 12, alignItems: 'center', color: 'rgba(26,26,26,0.55)', textDecoration: 'none', fontFamily: 'Roboto, sans-serif', fontSize: 13, transition: 'color 0.2s' }}
                                    onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#000000')}
                                    onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,26,0.55)')}>
                                    <span style={{ fontSize: 10, opacity: 0.4 }}>{l.nr}</span>
                                    {l.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div style={{ color: 'rgba(26,26,26,0.35)', fontFamily: 'Roboto, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Free Quote</div>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: 13, color: 'rgba(26,26,26,0.55)', lineHeight: 1.75, margin: '0 0 24px' }}>
                            Ready to transform your bathroom? Get in touch for a free, no-obligation consultation and fixed-price quote.
                        </p>
                        <a href="tel:08000000000" style={{ display: 'inline-block', backgroundColor: '#000000', color: '#FFFFFF', padding: '12px 24px', textDecoration: 'none', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500, transition: 'opacity 0.2s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.8')}
                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}>
                            Call Now
                        </a>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, paddingTop: 32, borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                    <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 11, color: 'rgba(26,26,26,0.3)', letterSpacing: '0.04em' }}>
                        © {new Date().getFullYear()} Breathless Bathrooms. All rights reserved.
                    </span>
                    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
                        <a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ color: 'rgba(26,26,26,0.35)', textDecoration: 'none', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = '#000000')}
                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,26,0.35)')}
                        >Back to top ↑</a>
                        <a href="#" style={{ color: 'rgba(26,26,26,0.25)', textDecoration: 'none', fontFamily: 'Roboto, sans-serif', fontSize: 11, transition: 'color 0.2s' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,26,0.5)')}
                            onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = 'rgba(26,26,26,0.25)')}
                        >Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
