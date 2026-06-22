import Container from './ui/Container';
import styles from './UrgencySection.module.css';

export type UrgencyCard = {
    title: string;
    description: string;
};

export type UrgencySectionProps = {
    title: string;
    subtitle?: string;
    cards: UrgencyCard[];
};

export default function UrgencySection({ title, subtitle, cards }: UrgencySectionProps) {
    return (
        <section className={styles.section} aria-labelledby="urgency-title">
            <Container>
                <div className={styles.header}>
                    <h2 className={styles.title} id="urgency-title">
                        {title}
                    </h2>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </div>

                <div className={styles.grid}>
                    {cards.map((card, index) => (
                        <article key={index} className={styles.card}>
                            <h3 className={styles.cardTitle}>{card.title}</h3>
                            <p className={styles.cardDesc}>{card.description}</p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
