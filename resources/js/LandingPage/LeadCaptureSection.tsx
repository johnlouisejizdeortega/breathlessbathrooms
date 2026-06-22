import { useEffect, useState } from 'react';
import Container from './ui/Container';
import styles from './LeadCaptureSection.module.css';

const GHL_FORM_SRC = 'https://api.leadconnectorhq.com/widget/form/AVEw95R5mKrOHNlfUnzf';

export type LeadCaptureSectionProps = {
    title: string;
    subtitle: string;
    variant?: 'section' | 'card';
};

export default function LeadCaptureSection({ title, subtitle, variant = 'section' }: LeadCaptureSectionProps) {
    const [iframeSrc, setIframeSrc] = useState('about:blank');

    useEffect(() => {
        const load = () => setIframeSrc(GHL_FORM_SRC);
        const events = ['scroll', 'touchstart', 'click', 'keydown'] as const;
        events.forEach(e => window.addEventListener(e, load, { once: true, passive: true }));
        const t = setTimeout(load, 3000);
        return () => {
            events.forEach(e => window.removeEventListener(e, load));
            clearTimeout(t);
        };
    }, []);

    const form = (
        <div className={styles.iframeWrap}>
            <iframe
                src={iframeSrc}
                data-src={GHL_FORM_SRC}
                className={styles.iframe}
                style={{ border: 'none', borderRadius: '3px' }}
                id="inline-AVEw95R5mKrOHNlfUnzf"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Auld Form"
                data-height="550"
                data-layout-iframe-id="inline-AVEw95R5mKrOHNlfUnzf"
                data-form-id="AVEw95R5mKrOHNlfUnzf"
                title="Auld Form"
            />
        </div>
    );

    const content = variant === 'card' ? (
        <div id="lead-form" style={{ width: '100%' }}>
            {form}
        </div>
    ) : (
        <section className={styles.section} id="lead" aria-labelledby="lead-title">
            <Container>
                <div className={styles.grid}>
                    <div>
                        <h2 className={styles.title} id="lead-title">
                            {title}
                        </h2>
                        <p className={styles.subtitle}>{subtitle}</p>

                        <div className={styles.aside} aria-label="What happens next">
                            <h3 className={styles.asideTitle}>What happens next</h3>
                            <ul className={styles.asideList}>
                                <li>You submit the form (stored in Google Sheets immediately).</li>
                                <li>We send a one-time verification code to your phone.</li>
                                <li>Your automation receives the outcome (verified / closed / timeout).</li>
                            </ul>
                        </div>
                    </div>

                    <div id="lead-form">{form}</div>
                </div>
            </Container>
        </section>
    );

    return content;
}
