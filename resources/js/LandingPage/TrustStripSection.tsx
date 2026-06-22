import Container from './ui/Container';
import styles from './TrustStripSection.module.css';
import { Check } from 'lucide-react';

export type TrustStripItem = {
    title?: string;
    iconLabel?: string;
    logo?: string;
};

export type TrustStripSectionProps = {
    items: TrustStripItem[];
};

export default function TrustStripSection({ items }: TrustStripSectionProps) {
    // Repeat items enough times so the scrolling track is wider than the viewport.
    // Keep the repeat count even so the second half matches the first half for a seamless -50% loop.
    const repeatCount = items.length <= 4 ? 8 : 6;
    const trackItems = Array.from({ length: repeatCount }, () => items).flat();

    if (items.length === 0) return null;

    return (
        <section className={styles.section} aria-label="Trust strip">
            <Container>
                <div className={styles.carouselWrapper}>
                    <div className={styles.carouselTrack}>
                        {trackItems.map((it, idx) => (
                            <div key={`${it.title || it.logo}-${idx}`} className={styles.item}>
                                {it.logo ? (
                                    <img src={it.logo} alt="Brand logo" className={styles.logo} width="160" height="60" />
                                ) : (
                                    <>
                                        <span className={styles.icon} aria-hidden="true">
                                            {it.iconLabel ? it.iconLabel : <Check size={16} strokeWidth={3} />}
                                        </span>
                                        <span className={styles.text}>{it.title}</span>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
