import { useState, useEffect } from 'react';

interface LoaderProps {
    onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
    const [count, setCount] = useState(0);
    const [visible, setVisible] = useState(true);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        const totalDuration = 2400;
        const steps = 100;
        const intervalMs = totalDuration / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += 1;
            setCount(current);
            if (current >= 100) {
                clearInterval(timer);
                setTimeout(() => {
                    setFading(true);
                    setTimeout(() => {
                        setVisible(false);
                        onComplete();
                    }, 600);
                }, 300);
            }
        }, intervalMs);

        return () => clearInterval(timer);
    }, [onComplete]);

    if (!visible) return null;

    const corner = { position: 'absolute' as const };
    const accent = '#000000';
    const hBar = { position: 'absolute' as const, height: 2, width: 28, backgroundColor: accent };
    const vBar = { position: 'absolute' as const, width: 2, height: 28, backgroundColor: accent };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#1E1E1E',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'opacity 0.6s ease',
            opacity: fading ? 0 : 1,
            pointerEvents: fading ? 'none' : 'all',
        }}>
            {/* TL corner */}
            <div style={{ ...corner, top: 36, left: 36 }}>
                <div style={{ ...hBar, top: 0, left: 0 }} />
                <div style={{ ...vBar, top: 0, left: 0 }} />
            </div>
            {/* TR corner */}
            <div style={{ ...corner, top: 36, right: 36 }}>
                <div style={{ ...hBar, top: 0, right: 0 }} />
                <div style={{ ...vBar, top: 0, right: 0 }} />
            </div>
            {/* BL corner */}
            <div style={{ ...corner, bottom: 36, left: 36 }}>
                <div style={{ ...hBar, bottom: 0, left: 0 }} />
                <div style={{ ...vBar, bottom: 0, left: 0 }} />
            </div>
            {/* BR corner */}
            <div style={{ ...corner, bottom: 36, right: 36 }}>
                <div style={{ ...hBar, bottom: 0, right: 0 }} />
                <div style={{ ...vBar, bottom: 0, right: 0 }} />
            </div>

            <div style={{ textAlign: 'center' }}>
                <div style={{
                    color: 'rgba(217,217,217,0.45)',
                    fontSize: 10,
                    letterSpacing: '0.45em',
                    fontFamily: 'Roboto, sans-serif',
                    fontWeight: 500,
                    marginBottom: 24,
                }}>
                    LOADING
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', lineHeight: 1 }}>
                    <span style={{
                        color: '#D9D9D9',
                        fontSize: 104,
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 300,
                        lineHeight: 1,
                        minWidth: 148,
                        textAlign: 'right',
                        display: 'inline-block',
                        letterSpacing: '-0.02em',
                    }}>
                        {count}
                    </span>
                    <span style={{
                        color: '#000000',
                        fontSize: 34,
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 300,
                        marginTop: 14,
                        marginLeft: 6,
                    }}>%</span>
                </div>
            </div>
        </div>
    );
}
