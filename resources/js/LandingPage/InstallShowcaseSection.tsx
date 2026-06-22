import Container from './ui/Container';
import styles from './InstallShowcaseSection.module.css';

export type InstallShowcaseSectionProps = {
    title: string;
    subtitle: string;
    supportingCopy: string;
    images?: Array<{ src: string; alt: string }>;
    trustPoints: string[];
};

export default function InstallShowcaseSection({
    title,
    subtitle,
    supportingCopy,
    images,
    trustPoints,
}: InstallShowcaseSectionProps) {
    const galleryItems =
        images && images.length > 0
            ? images
            : Array.from({ length: 6 }, (_, index) => ({
                  src: '',
                  alt: `Installation photo ${index + 1}`,
              }));

    return (
        <section className={styles.section} aria-labelledby="showcase-title">
            <Container>
                <header className={styles.header}>
                    <h2 className={styles.title} id="showcase-title">
                        {title}
                    </h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    <p className={styles.supportingCopy}>{supportingCopy}</p>
                </header>

                <div className={styles.gallery} aria-label="Installation gallery">
                    {galleryItems.map((item, index) => (
                        <div key={index} className={styles.galleryItem}>
                            {item.src ? (
                                <img className={styles.image} src={item.src} alt={item.alt} loading="lazy" width="800" height="600" />
                            ) : (
                                <div className={styles.placeholder} aria-hidden="true">
                                    Install photo
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className={styles.trustPoints}>
                    {trustPoints.map((point, index) => (
                        <div key={index} className={styles.trustPoint}>
                            {point}
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
