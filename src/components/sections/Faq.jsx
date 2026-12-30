'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRightIcon } from '@/components/ui/Icons';
import styles from './Faq.module.scss';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'ridamsatkar1@gmail.com';

const FAQS = [
  {
    num: '01',
    q: 'How do I get started?',
    a: 'Write to me with a few lines about your project or idea. I\u2019ll get back to you quickly via email or WhatsApp\u2014whichever you prefer.',
  },
  {
    num: '02',
    q: 'Can you handle both the design and the code?',
    a: 'Yes. I combine graphic design, UI/UX, and full-stack engineering\u2014so you work with one person from blank canvas to live deployment without handoff friction.',
  },
  {
    num: '03',
    q: 'How long does a project usually take?',
    a: 'Most custom websites take 2\u20134 weeks from first sketch to launch. Larger full-stack platforms or e-commerce builds vary by scope, and I\u2019ll give you an exact timeline upfront.',
  },
  {
    num: '04',
    q: 'Will I be able to update the site myself later?',
    a: 'Definitely. I build clean, intuitive setups and walk you through everything at launch so you never feel locked out of your own product.',
  },
  {
    num: '05',
    q: 'Do you provide support after launch?',
    a: 'Yes\u2014I stay in your corner with ongoing updates, performance checks, and technical support for as long as you need it.',
  },
  {
    num: '06',
    q: 'Do you work with clients and teams outside India?',
    a: 'Yes. Based in Nagpur, I work asynchronously and across time zones with founders, startups, and teams worldwide.',
  },
];

export default function Faq({ isReady = true }) {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    if (!isReady) return undefined;
    ScrollTrigger.refresh();
    return undefined;
  }, [isReady]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-faq-left]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-faq-item]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-faq-list]',
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" ref={sectionRef} className={styles.faq}>
      <div className={styles.inner}>
        {/* Left Column: Title + Sticky Personal Note Card */}
        <div className={styles.leftCol}>
          <h2 data-faq-left className={styles.title}>
            Asked &amp; answered<span className={styles.titleAccent}>.</span>
          </h2>

          <div data-faq-left className={styles.noteCard}>
            <p className={styles.noteCopy}>
              Still deciding? Drop me a quick message with what&rsquo;s on your
              mind, and I&rsquo;ll reply with an honest next step.
            </p>
            <a href={`mailto:${EMAIL}`} className={styles.noteLink}>
              <span>Write to me</span>
              <span className={styles.noteArrow} aria-hidden="true">
                <ArrowRightIcon size={14} />
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Accordion Q&A */}
        <div data-faq-list className={styles.accordion}>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.num}`;
            const triggerId = `faq-trigger-${item.num}`;

            return (
              <div
                key={item.num}
                data-faq-item
                className={`${styles.item} ${isOpen ? styles.isOpen : ''}`}
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className={styles.num}>{item.num}</span>
                  <span className={styles.question}>{item.q}</span>
                  <span className={styles.toggleIcon} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={styles.answerWrap}
                >
                  <div className={styles.answerClip}>
                    <p className={styles.answerInner}>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
