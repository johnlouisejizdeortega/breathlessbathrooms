import { useState, useEffect } from 'react';

const LOGO_DARK  = 'https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782152985/75aed573-c2c0-441b-87e5-b1327e24396e_rupypn.svg';
const LOGO_WHITE = 'https://res.cloudinary.com/dqw9fo2w1/image/upload/v1782153048/breathless-bathrooms-white_j07cr6.svg';

const navLinks = [
    { nr: '1.0', label: 'Services', href: '#services' },
    { nr: '2.0', label: 'Our Work', href: '#our-work' },
    { nr: '3.0', label: 'Process', href: '#process' },
    { nr: '4.0', label: 'Why Us', href: '#why-us' },
    { nr: '5.0', label: 'About', href: '#about' },
];

export default function TelkomNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const textColor  = scrolled ? '#1A1A1A' : '#FFFFFF';
    const logoSrc    = scrolled ? LOGO_DARK : LOGO_WHITE;
    const bg         = scrolled ? 'rgba(255,255,255,0.97)' : 'transparent';
    const border     = scrolled ? '1px solid rgba(0,0,0,0.08)' : '1px solid transparent';

    // Button: solid black when scrolled, white outline when on hero
    const btnBg      = scrolled ? '#000000' : 'transparent';
    const btnColor   = '#FFFFFF';
    const btnBorder  = scrolled ? '1px solid #000000' : '1px solid rgba(255,255,255,0.7)';

    const hamColor   = scrolled ? '#1A1A1A' : '#FFFFFF';

    return (
        <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, backgroundColor: bg, borderBottom: border, transition: 'background-color 0.35s ease, border-color 0.35s ease' }}>
            {/* Desktop */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 48px', gap: 48 }}>
                <a href="#" style={{ lineHeight: 0, display: 'block', textDecoration: 'none', flexShrink: 0 }}>
                    <img src={logoSrc} alt="Breathless Bathrooms" style={{ height: 68, width: 'auto', display: 'block', transition: 'opacity 0.35s ease' }} />
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: 36, flexShrink: 0 }}>
                    {navLinks.map(l => (
                        <a key={l.nr} href={l.href} style={{ display: 'flex', flexDirection: 'column', gap: 2, color: textColor, textDecoration: 'none', transition: 'color 0.35s ease, opacity 0.2s' }}
                            onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
                            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                            <span style={{ fontSize: 9, opacity: 0.5, fontFamily: 'Roboto, sans-serif', letterSpacing: '0.08em' }}>{l.nr}</span>
                            <span style={{ fontSize: 11, fontFamily: 'Roboto, sans-serif', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{l.label}</span>
                        </a>
                    ))}

                    <a href="#contact" style={{ backgroundColor: btnBg, color: btnColor, border: btnBorder, padding: '10px 22px', textDecoration: 'none', fontSize: 11, letterSpacing: '0.1em', fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase', fontWeight: 500, transition: 'background-color 0.35s ease, border-color 0.35s ease, opacity 0.2s' }}
                        onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                        Get a Quote
                    </a>
                </div>
            </div>

            {/* Mobile bar */}
            <div style={{ display: 'none' }} className="mobile-bar">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px' }}>
                    <a href="#" style={{ lineHeight: 0, display: 'block', textDecoration: 'none' }}>
                        <img src={logoSrc} alt="Breathless Bathrooms" style={{ height: 56, width: 'auto', display: 'block', transition: 'opacity 0.35s ease' }} />
                    </a>
                    <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'flex-end' }}>
                        <span style={{ display: 'block', width: 24, height: 2, backgroundColor: hamColor, transition: 'transform 0.3s, opacity 0.3s, background-color 0.35s', transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
                        <span style={{ display: 'block', width: 18, height: 2, backgroundColor: hamColor, transition: 'opacity 0.3s, background-color 0.35s', opacity: menuOpen ? 0 : 1 }} />
                        <span style={{ display: 'block', width: 24, height: 2, backgroundColor: hamColor, transition: 'transform 0.3s, background-color 0.35s', transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
                    </button>
                </div>
                {menuOpen && (
                    <div style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid rgba(0,0,0,0.07)', padding: '8px 0 32px', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
                        {[{ nr: '0.0', label: 'Home', href: '#' }, ...navLinks, { nr: '6.0', label: 'Get a Quote', href: '#contact' }].map(l => (
                            <a key={l.nr} href={l.href} onClick={() => setMenuOpen(false)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid rgba(0,0,0,0.06)', color: '#1A1A1A', textDecoration: 'none' }}>
                                <span style={{ fontSize: 20, fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}>{l.label}</span>
                                <span style={{ fontSize: 11, opacity: 0.3, fontFamily: 'Roboto, sans-serif' }}>{l.nr}</span>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
