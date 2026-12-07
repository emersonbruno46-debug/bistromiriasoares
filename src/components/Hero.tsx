import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { useOpenStatus } from '../hooks/useOpenStatus';
import { EASE, SplitWords } from './Reveal';
import styles from './Hero.module.css';

const Marquee: React.FC = () => {
  const items = SITE_CONTENT.flavors.categories;
  const row = (
    <div className={styles.item} aria-hidden="true">
      {items.map((c) => (
        <React.Fragment key={c}>
          <span>{c}</span>
          <span className={styles.sep} />
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div className={styles.marquee} aria-label={items.join(', ')} role="group">
      <div className={styles.track}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const { hero, brand } = SITE_CONTENT;
  const status = useOpenStatus();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0px', '80px']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section className={styles.hero} id="inicio-hero" ref={ref}>
      <div className={styles.stage}>
        {/* Foto em tela cheia */}
        <motion.div className={styles.photo} style={{ y: reduce ? 0 : imgY }} aria-hidden="true">
          <motion.picture
            className={styles.kenburns}
            initial={reduce ? false : { scale: 1.22 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 3.2, ease: EASE }}
          >
            <source media="(max-width: 767px)" srcSet={hero.image.src} />
            <img src="/assets/images/patio-horizontal.webp" alt="" />
          </motion.picture>
        </motion.div>

        {/* Luz quente que passeia sobre a foto (movimento contínuo) */}
        <div className={styles.light} aria-hidden="true" />
        <div className={styles.veil} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        {/* Rótulo de vidro: status ao vivo */}
        <motion.div className={`${styles.glass} ${styles.status}`} {...fade(0.15)}>
          <span className={`${styles.dot} ${status.isOpen ? '' : styles.dotClosed}`} aria-hidden="true" />
          <span>{status.label}</span>
        </motion.div>

        <motion.div className={`container ${styles.content}`} style={{ y: reduce ? 0 : copyY, opacity: reduce ? 1 : copyOpacity }}>
          <span className={`eyebrow ${styles.eyebrow}`}>
            <SplitWords text={hero.eyebrow} onLoad delay={0.2} />
          </span>

          <h1 className={styles.title} aria-label={hero.h1}>
            <span aria-hidden="true">
              <SplitWords text={hero.h1} onLoad delay={0.3} italicFrom={3} />
            </span>
          </h1>

          <motion.p className={styles.description} {...fade(0.95)}>
            {hero.description}
          </motion.p>

          <motion.div className={styles.actions} {...fade(1.1)}>
            <a href="#sabores" className="btn btn-creme">
              {hero.primaryCta} <ArrowDown size={18} />
            </a>
            <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
              {hero.secondaryCta} <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Selo giratório de vidro */}
        <motion.a href="#sabores" className={`${styles.glass} ${styles.badge}`} aria-label="Ver sabores" {...fade(1.4)}>
          <svg className={styles.badgeSvg} viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
            </defs>
            <text>
              <textPath href="#circ">TAIOBEIRAS · MINAS GERAIS · BISTRÔ ·</textPath>
            </text>
          </svg>
          <ArrowDown size={24} />
        </motion.a>
      </div>

      <Marquee />
    </section>
  );
};
