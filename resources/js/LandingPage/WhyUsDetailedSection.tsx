import Container from './ui/Container';
import styles from './WhyUsDetailedSection.module.css';

const openFormModal = () => window.dispatchEvent(new Event('openFormModal'));

export type WhyUsDetailedCard = {
    title: string;
    description: string;
    bullets?: string[];
    highlight?: string;
    tone?: 'default' | 'accent' | 'inverted';
};

export type ComparisonRow = {
    feature: string;
    auld: string;
    others: string;
};

export type WhyUsDetailedSectionProps = {
    eyebrow?: string;
    title: string;
    titleEmphasis?: string;
    subtitle: string;
    openingCopy?: string;
    cards?: WhyUsDetailedCard[];
    comparisonRows?: ComparisonRow[];
    ctaLabel: string;
    ctaNote: string;
};

export default function WhyUsDetailedSection({
    eyebrow,
    title,
    titleEmphasis,
    subtitle,
    openingCopy,
    cards,
    comparisonRows,
    ctaLabel,
    ctaNote,
}: WhyUsDetailedSectionProps) {
    return (
        <section className={styles.section} aria-labelledby="difference-title">
            <Container>
                <header className={styles.header}>
                    {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
                    <h2 className={styles.title} id="difference-title">
                        {title} {titleEmphasis && <span className={styles.emphasis}>{titleEmphasis}</span>}
                    </h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    {openingCopy && <p className={styles.openingCopy}>{openingCopy}</p>}
                </header>

                {comparisonRows && comparisonRows.length > 0 ? (
                    <div className={styles.tableWrapper}>
                        <table className={styles.comparisonTable}>
                            <thead>
                                <tr>
                                    <th className={styles.thFeature}></th>
                                    <th className={styles.thAuld}>Auld Heating & Plumbing</th>
                                    <th className={styles.thOthers}>Other Local Installers</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonRows.map((row, idx) => (
                                    <tr key={idx} className={styles.tableRow}>
                                        <td className={styles.tdFeature}>{row.feature}</td>
                                        <td className={styles.tdAuld}>{row.auld}</td>
                                        <td className={styles.tdOthers}>{row.others}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : cards && cards.length > 0 ? (
                    <div className={styles.grid}>
                        {cards.map((c) => (
                            <article
                                key={c.title}
                                className={[styles.card, c.tone === 'accent' && styles.cardAccent, c.tone === 'inverted' && styles.cardInverted]
                                    .filter(Boolean)
                                    .join(' ')}
                            >
                                <h3 className={styles.cardTitle}>{c.title}</h3>
                                <p className={styles.cardDesc}>{c.description}</p>

                                {c.bullets && c.bullets.length > 0 && (
                                    <ul className={styles.list}>
                                        {c.bullets.map((b) => (
                                            <li key={b} className={styles.li}>
                                                <span className={styles.tick} aria-hidden="true">
                                                    ✓
                                                </span>
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {c.highlight && <div className={styles.highlight}>{c.highlight}</div>}
                            </article>
                        ))}
                    </div>
                ) : null}

                <div className={styles.bottom}>
                    <button className={styles.cta} onClick={openFormModal}>
                        {ctaLabel}
                    </button>
                    <p className={styles.note}>{ctaNote}</p>
                </div>
            </Container>
        </section>
    );
}
