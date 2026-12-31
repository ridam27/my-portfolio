'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '@/components/ui/Icons';
import styles from './ContactHero.module.scss';

const EMAIL = 'ridamsatkar1@gmail.com';
const AVATAR_SRC = '/images/ridam-avatar.webp';
const RESUME_SRC = '/images/ridam-resume.pdf';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/#services', label: 'Services' },
];

// Replace with your exact profile URLs
const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/', Icon: GitHubIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
  { name: 'LeetCode', href: 'https://leetcode.com/', Icon: LeetCodeIcon },
];

const STEPS = [
  { num: '01', label: 'Services' },
  { num: '02', label: 'Scope' },
  { num: '03', label: 'Details' },
  { num: '04', label: 'Review' },
];

const SERVICES = [
  {
    id: 'web-design',
    title: 'Web design',
    desc: 'Custom websites designed from a blank page for clarity, structure and intent.',
  },
  {
    id: 'development',
    title: 'Development',
    desc: 'Pixel-perfect builds that load fast and launch with a CMS you can run yourself.',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX',
    desc: 'Structure, wireframes and flows grounded in how your visitors actually behave.',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    desc: 'Stores that sell the product properly, from product pages to checkout.',
  },
  {
    id: 'care-support',
    title: 'Care & support',
    desc: 'Updates, speed and technical support after launch, for as long as you need.',
    wide: true,
  },
];

const PROJECT_TYPES = [
  { id: 'landing', title: 'Landing page', desc: 'One page, one goal' },
  { id: 'business', title: 'Business website', desc: 'Around 5 to 8 pages' },
  { id: 'larger', title: 'Larger website', desc: 'More pages, CMS, integrations' },
  { id: 'store', title: 'Online store', desc: 'Products, cart and checkout' },
  { id: 'unsure', title: 'Not sure yet', desc: 'I’ll suggest a scope' },
];

const BUDGETS = [
  '₹40,000 – ₹75,000',
  '₹75,000 – ₹1,25,000',
  '₹1,25,000 – ₹2,00,000',
  'Above ₹2,00,000',
];

const LAUNCHES = [
  'As soon as possible',
  'In 1 to 3 months',
  'In 3 to 6 months',
  'Just planning ahead',
];

const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'Singapore',
  'United Arab Emirates',
  'Other',
];

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
  }
}

export default function ContactHero() {
  const heroRef = useRef(null);
  const copyTimerRef = useRef(null);
  const briefTimerRef = useRef(null);

  const [avatarOk, setAvatarOk] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  // 4-step wizard state (nothing pre-selected or pre-filled)
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [projectType, setProjectType] = useState('');
  const [projectOpen, setProjectOpen] = useState(false);
  const [budget, setBudget] = useState('');
  const [launch, setLaunch] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const activeProject = PROJECT_TYPES.find((p) => p.id === projectType) || null;
  const progressPct = (step / STEPS.length) * 100;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (briefTimerRef.current) window.clearTimeout(briefTimerRef.current);
    };
  }, []);

  // Mobile drawer scroll lock + Escape + tablet/desktop auto-close
  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tabletMq = window.matchMedia('(min-width: 768px)');
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    tabletMq.addEventListener('change', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      tabletMq.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  // Crisp mount choreography
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out', force3D: true },
      });

      tl.from('[data-ch-top]', {
        y: -16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
      })
        .from(
          '[data-ch-left]',
          {
            y: 34,
            opacity: 0,
            duration: 0.82,
            stagger: 0.08,
          },
          0.08
        )
        .from(
          '[data-ch-card]',
          {
            y: 44,
            opacity: 0,
            scale: 0.97,
            duration: 0.9,
          },
          0.16
        );
    }, hero);

    return () => ctx.revert();
  }, []);

  const clearError = (key) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    clearError('services');
  };

  const validateStep = (targetStep) => {
    const nextErrors = {};

    if (targetStep === 1) {
      if (selectedServices.length === 0) {
        nextErrors.services = 'Please choose at least one service to continue.';
      }
    }

    if (targetStep === 2) {
      if (!projectType) {
        nextErrors.project = 'Please choose a project type.';
      }
      if (!budget) {
        nextErrors.budget = 'Please pick an estimated budget range.';
      }
      if (!launch) {
        nextErrors.launch = 'Please select your target launch window.';
      }
    }

    if (targetStep === 3) {
      if (!name.trim()) {
        nextErrors.name = 'Please enter your name.';
      }
      if (!email.trim()) {
        nextErrors.email = 'Please enter your email address.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validateStep(step)) return;
    setProjectOpen(false);
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setErrors({});
    setProjectOpen(false);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleStepJump = (target) => {
    if (target < step) {
      setErrors({});
      setProjectOpen(false);
      setStep(target);
      return;
    }
    if (target === step) return;
    // Allow forward jumps only when current and intermediate steps are valid
    for (let s = step; s < target; s += 1) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }
    setProjectOpen(false);
    setStep(target);
  };

  const buildBriefText = () => {
    const serviceNames = SERVICES.filter((s) =>
      selectedServices.includes(s.id)
    ).map((s) => s.title);

    const lines = [
      `Hi Ridam,`,
      ``,
      `Services: ${serviceNames.join(', ')}`,
      `Project: ${activeProject ? `${activeProject.title} (${activeProject.desc})` : 'Not specified'}`,
      `Budget: ${budget}`,
      `Launch: ${launch}`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      ...(location ? [`Location: ${location}`] : []),
      ...(website.trim() ? [`Current website: ${website.trim()}`] : []),
      ...(notes.trim() ? [``, `Project details:`, notes.trim()] : []),
    ];

    return lines.join('\n');
  };

  const handleSend = async () => {
    if (submitting) return;

    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) {
      setStep(3);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const bodyText = buildBriefText();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          services: selectedServices,
          projectType,
          budget,
          launch,
          name: name.trim(),
          email: email.trim(),
          location,
          website: website.trim(),
          notes: notes.trim(),
          hp_token: honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
          if (data.errors.services) setStep(1);
          else if (data.errors.project || data.errors.budget || data.errors.launch) {
            setStep(2);
          } else if (data.errors.name || data.errors.email) {
            setStep(3);
          }
          return;
        }

        setSubmitError(
          data.message ||
            'Something went wrong while sending. Please try again or email me directly.'
        );
        return;
      }

      setSubmitted({
        name: name.trim(),
        email: email.trim(),
        bodyText,
        emailed: Boolean(data.emailed),
      });
    } catch {
      setSubmitError(
        'Network error while sending. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    await copyText(EMAIL);
    setEmailCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    await copyText(submitted.bodyText);
    setBriefCopied(true);
    if (briefTimerRef.current) window.clearTimeout(briefTimerRef.current);
    briefTimerRef.current = window.setTimeout(() => setBriefCopied(false), 2200);
  };

  const handleReset = () => {
    setSubmitted(null);
    setStep(1);
    setSelectedServices([]);
    setProjectType('');
    setProjectOpen(false);
    setBudget('');
    setLaunch('');
    setName('');
    setEmail('');
    setLocation('');
    setWebsite('');
    setNotes('');
    setHoneypot('');
    setErrors({});
    setSubmitError('');
    setBriefCopied(false);
  };

  const selectedServiceNames = SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  )
    .map((s) => s.title)
    .join(', ');

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      <div className={styles.surface}>
        <div className={styles.inner}>
          {/* Top Bar */}
          <div className={styles.topBar}>
            <Link href="/" data-ch-top className={styles.brandMark}>
              <span className={styles.avatar}>
                {avatarOk ? (
                  <img
                    src={AVATAR_SRC}
                    alt="Ridam Satkar"
                    className={styles.avatarImg}
                    decoding="async"
                    onError={() => setAvatarOk(false)}
                  />
                ) : (
                  'RS'
                )}
              </span>
              <span className={styles.brandName}>Ridam Satkar</span>
            </Link>

            <nav
              data-ch-top
              className={styles.navPill}
              aria-label="Contact navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              data-ch-top
              className={`${styles.menuToggle} ${menuOpen ? styles.isOpen : ''}`}
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={menuOpen}
              aria-controls="contact-mobile-drawer"
            >
              <span className={styles.menuLine} aria-hidden="true" />
              <span className={styles.menuLine} aria-hidden="true" />
            </button>
          </div>

          {/* Main Split: Copy + Direct Socials LEFT | 4-Step Wizard RIGHT */}
          <div className={styles.splitGrid}>
            <div className={styles.leftCol} data-cursor-theme="accent">
              <div className={styles.heroCopy}>
                <h1 data-ch-left className={styles.headline}>
                  Bring me the{' '}
                  <span className={styles.headlineAccent}>impossible one.</span>
                </h1>

                <p data-ch-left className={styles.description}>
                  Great ideas rarely arrive neat and finished. Whether
                  you&rsquo;re starting from a blank page or untangling a tough
                  technical problem, I love building the things others call too
                  ambitious.
                </p>
              </div>

              <span data-ch-left className={styles.rule} aria-hidden="true" />

              <div data-ch-left className={styles.directBlock}>
                <h2 className={styles.smallHeading}>Say Hi anytime</h2>
                <p className={styles.smallCopy}>
                  Drop a short email and I will reply. (Usually within 24
                  hours&mdash;no automated scripts, just me.)
                </p>

                <div className={styles.directActions}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`${styles.emailPill} ${
                      emailCopied ? styles.isCopied : ''
                    }`}
                    aria-label="Copy email address"
                    data-cursor-label={emailCopied ? 'DONE' : 'COPY'}
                  >
                    <span className={styles.emailText}>{EMAIL}</span>
                    <span className={styles.emailBadge}>
                      {emailCopied ? (
                        <>
                          <CheckIcon size={12} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </span>
                  </button>

                  <ul className={styles.socialRow} aria-label="Social profiles">
                    {SOCIALS.map(({ name: socialName, href, Icon }) => (
                      <li key={socialName}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.socialBtn}
                          aria-label={socialName}
                          data-cursor-label="OPEN"
                        >
                          <Icon size={16} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: 4-Step Interactive Project Brief Wizard */}
            <div data-ch-card className={styles.wizardCard}>
              {submitted ? (
                <div className={styles.receipt} role="status" aria-live="polite">
                  <div className={styles.receiptTop}>
                    <span className={styles.receiptIcon} aria-hidden="true">
                      <CheckIcon size={20} />
                    </span>
                    <div>
                      <h2 className={styles.stepTitle}>Brief received.</h2>
                      <p className={styles.stepSub}>
                        Thanks, {submitted.name}. Your brief is saved and I
                        will reply directly to {submitted.email} within 24
                        hours.
                      </p>
                    </div>
                  </div>

                  <dl className={styles.reviewList}>
                    <div className={styles.reviewRow}>
                      <dt>From</dt>
                      <dd>{submitted.name}</dd>
                    </div>
                    <div className={styles.reviewRow}>
                      <dt>Reply to</dt>
                      <dd>{submitted.email}</dd>
                    </div>
                    <div className={styles.reviewRow}>
                      <dt>Services</dt>
                      <dd>{selectedServiceNames}</dd>
                    </div>
                    <div className={styles.reviewRow}>
                      <dt>Project</dt>
                      <dd>{activeProject ? activeProject.title : '—'}</dd>
                    </div>
                  </dl>

                  <div className={styles.receiptActions}>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className={styles.continueBtn}
                      data-cursor-label={briefCopied ? 'DONE' : 'COPY'}
                    >
                      <span>{briefCopied ? 'Brief copied' : 'Copy brief'}</span>
                      <span className={styles.continueArrow} aria-hidden="true">
                        <span>
                          {briefCopied ? (
                            <CheckIcon size={14} />
                          ) : (
                            <CopyIcon size={13} />
                          )}
                        </span>
                        <span>
                          {briefCopied ? (
                            <CheckIcon size={14} />
                          ) : (
                            <CopyIcon size={13} />
                          )}
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className={styles.secondaryBtn}
                    >
                      Start over
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* 4-Step Progress Header */}
                  <div className={styles.stepper}>
                    <div className={styles.stepTabs} role="tablist" aria-label="Form steps">
                      {STEPS.map((item, idx) => {
                        const stepNum = idx + 1;
                        const isActive = step === stepNum;
                        const isDone = stepNum < step;
                        return (
                          <button
                            key={item.num}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleStepJump(stepNum)}
                            className={`${styles.stepTab} ${
                              isActive ? styles.isActive : ''
                            } ${isDone ? styles.isDone : ''}`}
                          >
                            <span className={styles.tabNum}>{item.num}</span>
                            <span className={styles.tabLabel}>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className={styles.progressTrack} aria-hidden="true">
                      <div
                        className={styles.progressFill}
                        style={{ width: `${progressPct}%` }}
                      >
                        <span className={styles.progressDot} />
                      </div>
                    </div>
                  </div>

                  {/* Hidden anti-spam honeypot (non-semantic name avoids browser autofill) */}
                  <div className={styles.honeypot} aria-hidden="true">
                    <label htmlFor="wf-hp">Leave blank</label>
                    <input
                      id="wf-hp"
                      name="hp_token"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Step Content */}
                  <div className={styles.stepBody}>
                    {/* 01 SERVICES */}
                    {step === 1 && (
                      <div className={styles.stepPanel}>
                        <div className={styles.stepHeadingWrap}>
                          <h2 className={styles.stepTitle}>What do you need?</h2>
                          <p className={styles.stepSub}>
                            Choose as many as apply.
                          </p>
                        </div>

                        <div className={styles.serviceGrid}>
                          {SERVICES.map((svc) => {
                            const checked = selectedServices.includes(svc.id);
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => toggleService(svc.id)}
                                className={`${styles.serviceCard} ${
                                  svc.wide ? styles.isWide : ''
                                } ${checked ? styles.isSelected : ''}`}
                                aria-pressed={checked}
                              >
                                <span
                                  className={styles.radioCircle}
                                  aria-hidden="true"
                                >
                                  {checked && <CheckIcon size={12} />}
                                </span>
                                <span className={styles.serviceText}>
                                  <span className={styles.serviceTitle}>
                                    {svc.title}
                                  </span>
                                  <span className={styles.serviceDesc}>
                                    {svc.desc}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {errors.services && (
                          <p className={styles.fieldError} role="alert">
                            {errors.services}
                          </p>
                        )}
                      </div>
                    )}

                    {/* 02 SCOPE & TIMING */}
                    {step === 2 && (
                      <div className={styles.stepPanel}>
                        <div className={styles.stepHeadingWrap}>
                          <h2 className={styles.stepTitle}>Scope and timing</h2>
                          <p className={styles.stepSub}>
                            A rough idea is fine. Every project gets a written
                            quote after the first call.
                          </p>
                        </div>

                        {/* Project Custom Dropdown Accordion */}
                        <div className={styles.group}>
                          <span className={styles.groupLabel}>Project</span>

                          <button
                            type="button"
                            onClick={() => setProjectOpen((prev) => !prev)}
                            className={`${styles.dropdownTrigger} ${
                              projectOpen ? styles.isOpen : ''
                            } ${errors.project ? styles.hasError : ''}`}
                            aria-expanded={projectOpen}
                          >
                            <span className={styles.dropdownMeta}>
                              <span
                                className={`${styles.dropdownTitle} ${
                                  !activeProject ? styles.isPlaceholder : ''
                                }`}
                              >
                                {activeProject
                                  ? activeProject.title
                                  : 'Select a project type'}
                              </span>
                              <span className={styles.dropdownDesc}>
                                {activeProject
                                  ? activeProject.desc
                                  : 'Choose the closest fit'}
                              </span>
                            </span>
                            <span
                              className={`${styles.chevronWrap} ${
                                projectOpen ? styles.isOpen : ''
                              }`}
                              aria-hidden="true"
                            >
                              <ChevronDownIcon size={14} />
                            </span>
                          </button>

                          {projectOpen && (
                            <div className={styles.dropdownList} role="radiogroup">
                              {PROJECT_TYPES.map((item) => {
                                const selected = projectType === item.id;
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    onClick={() => {
                                      setProjectType(item.id);
                                      setProjectOpen(false);
                                      clearError('project');
                                    }}
                                    className={`${styles.dropdownOption} ${
                                      selected ? styles.isSelected : ''
                                    }`}
                                  >
                                    <span
                                      className={styles.radioCircle}
                                      aria-hidden="true"
                                    >
                                      {selected && <CheckIcon size={12} />}
                                    </span>
                                    <span className={styles.optionText}>
                                      <span className={styles.optionTitle}>
                                        {item.title}
                                      </span>
                                      <span className={styles.optionDesc}>
                                        {item.desc}
                                      </span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {errors.project && (
                            <p className={styles.fieldError} role="alert">
                              {errors.project}
                            </p>
                          )}
                        </div>

                        {/* Budget Radio Pills */}
                        <div className={styles.group}>
                          <span className={styles.groupLabel}>Budget</span>
                          <div className={styles.pillGroup} role="radiogroup">
                            {BUDGETS.map((item) => {
                              const selected = budget === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() => {
                                    setBudget(item);
                                    clearError('budget');
                                  }}
                                  className={`${styles.pillOption} ${
                                    selected ? styles.isSelected : ''
                                  }`}
                                >
                                  <span
                                    className={styles.pillCircle}
                                    aria-hidden="true"
                                  >
                                    {selected && <CheckIcon size={10} />}
                                  </span>
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>
                          {errors.budget && (
                            <p className={styles.fieldError} role="alert">
                              {errors.budget}
                            </p>
                          )}
                        </div>

                        {/* Launch Window Radio Pills */}
                        <div className={styles.group}>
                          <span className={styles.groupLabel}>Launch</span>
                          <div className={styles.pillGroup} role="radiogroup">
                            {LAUNCHES.map((item) => {
                              const selected = launch === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() => {
                                    setLaunch(item);
                                    clearError('launch');
                                  }}
                                  className={`${styles.pillOption} ${
                                    selected ? styles.isSelected : ''
                                  }`}
                                >
                                  <span
                                    className={styles.pillCircle}
                                    aria-hidden="true"
                                  >
                                    {selected && <CheckIcon size={10} />}
                                  </span>
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>
                          {errors.launch && (
                            <p className={styles.fieldError} role="alert">
                              {errors.launch}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* 03 DETAILS */}
                    {step === 3 && (
                      <div className={styles.stepPanel}>
                        <div className={styles.stepHeadingWrap}>
                          <h2 className={styles.stepTitle}>About you</h2>
                          <p className={styles.stepSub}>
                            So I know who to reply to. Fields marked optional can
                            be left blank.
                          </p>
                        </div>

                        <div className={styles.twoCol}>
                          <div className={styles.field}>
                            <label htmlFor="wf-name" className={styles.groupLabel}>
                              Name
                            </label>
                            <input
                              id="wf-name"
                              type="text"
                              autoComplete="name"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                clearError('name');
                              }}
                              className={`${styles.input} ${
                                errors.name ? styles.hasError : ''
                              }`}
                            />
                            {errors.name && (
                              <p className={styles.fieldError} role="alert">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div className={styles.field}>
                            <label htmlFor="wf-email" className={styles.groupLabel}>
                              Email
                            </label>
                            <input
                              id="wf-email"
                              type="email"
                              autoComplete="email"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                clearError('email');
                              }}
                              className={`${styles.input} ${
                                errors.email ? styles.hasError : ''
                              }`}
                            />
                            {errors.email && (
                              <p className={styles.fieldError} role="alert">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div className={styles.field}>
                            <div className={styles.labelRow}>
                              <label
                                htmlFor="wf-location"
                                className={styles.groupLabel}
                              >
                                Location
                              </label>
                              <span className={styles.optionalTag}>optional</span>
                            </div>
                            <div className={styles.selectWrap}>
                              <select
                                id="wf-location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className={`${styles.input} ${styles.select} ${
                                  !location ? styles.isPlaceholder : ''
                                }`}
                              >
                                <option value="">Select your country</option>
                                {COUNTRIES.map((country) => (
                                  <option key={country} value={country}>
                                    {country}
                                  </option>
                                ))}
                              </select>
                              <span
                                className={styles.selectChevron}
                                aria-hidden="true"
                              >
                                <ChevronDownIcon size={13} />
                              </span>
                            </div>
                          </div>

                          <div className={styles.field}>
                            <div className={styles.labelRow}>
                              <label
                                htmlFor="wf-website"
                                className={styles.groupLabel}
                              >
                                Current website
                              </label>
                              <span className={styles.optionalTag}>optional</span>
                            </div>
                            <input
                              id="wf-website"
                              type="text"
                              placeholder="yourcompany.com"
                              value={website}
                              onChange={(e) => setWebsite(e.target.value)}
                              className={styles.input}
                            />
                          </div>
                        </div>

                        <div className={styles.field}>
                          <div className={styles.labelRow}>
                            <label htmlFor="wf-notes" className={styles.groupLabel}>
                              What&rsquo;s prompting the project?
                            </label>
                            <span className={styles.optionalTag}>optional</span>
                          </div>
                          <textarea
                            id="wf-notes"
                            rows={4}
                            placeholder="What’s not working today, and what would a good result look like?"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className={styles.textarea}
                          />
                        </div>
                      </div>
                    )}

                    {/* 04 REVIEW */}
                    {step === 4 && (
                      <div className={styles.stepPanel}>
                        <div className={styles.stepHeadingWrap}>
                          <h2 className={styles.stepTitle}>Review your brief</h2>
                          <p className={styles.stepSub}>
                            Double-check everything below. I&rsquo;ll receive
                            your brief directly and reply within 24 hours.
                          </p>
                        </div>

                        <dl className={styles.reviewList}>
                          <div className={styles.reviewRow}>
                            <dt>
                              <span>Services</span>
                              <button
                                type="button"
                                onClick={() => handleStepJump(1)}
                                className={styles.editLink}
                              >
                                Edit
                              </button>
                            </dt>
                            <dd>{selectedServiceNames}</dd>
                          </div>

                          <div className={styles.reviewRow}>
                            <dt>
                              <span>Project</span>
                              <button
                                type="button"
                                onClick={() => handleStepJump(2)}
                                className={styles.editLink}
                              >
                                Edit
                              </button>
                            </dt>
                            <dd>
                              {activeProject
                                ? `${activeProject.title} · ${activeProject.desc}`
                                : '—'}
                            </dd>
                          </div>

                          <div className={styles.reviewRow}>
                            <dt>
                              <span>Budget</span>
                            </dt>
                            <dd>{budget}</dd>
                          </div>

                          <div className={styles.reviewRow}>
                            <dt>
                              <span>Launch</span>
                            </dt>
                            <dd>{launch}</dd>
                          </div>

                          <div className={styles.reviewRow}>
                            <dt>
                              <span>Contact</span>
                              <button
                                type="button"
                                onClick={() => handleStepJump(3)}
                                className={styles.editLink}
                              >
                                Edit
                              </button>
                            </dt>
                            <dd>
                              {name} &middot; {email}
                              {location ? ` · ${location}` : ''}
                            </dd>
                          </div>

                          {website.trim() && (
                            <div className={styles.reviewRow}>
                              <dt>Website</dt>
                              <dd>{website.trim()}</dd>
                            </div>
                          )}

                          {notes.trim() && (
                            <div className={styles.reviewRow}>
                              <dt>Notes</dt>
                              <dd className={styles.reviewNotes}>{notes.trim()}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    )}
                  </div>

                  {submitError && (
                    <p className={styles.submitError} role="alert">
                      {submitError}
                    </p>
                  )}

                  {/* Persistent Wizard Footer */}
                  <div className={styles.wizardFooter}>
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={submitting}
                        className={styles.backBtn}
                      >
                        <span className={styles.backCircle} aria-hidden="true">
                          <ArrowLeftIcon size={13} />
                        </span>
                        <span>Back</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    <div className={styles.footerRight}>
                      <span className={styles.stepCounter}>
                        Step {step} of {STEPS.length}
                      </span>

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={handleContinue}
                          className={styles.continueBtn}
                          data-cursor-label="NEXT"
                        >
                          <span>Continue</span>
                          <span className={styles.continueArrow} aria-hidden="true">
                            <span>
                              <ArrowRightIcon size={14} />
                            </span>
                            <span>
                              <ArrowRightIcon size={14} />
                            </span>
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSend}
                          disabled={submitting}
                          className={`${styles.continueBtn} ${styles.sendBtn}`}
                          data-cursor-label="SEND"
                        >
                          <span>{submitting ? 'Sending...' : 'Send brief'}</span>
                          <span className={styles.continueArrow} aria-hidden="true">
                            <span>
                              <ArrowRightIcon size={14} />
                            </span>
                            <span>
                              <ArrowRightIcon size={14} />
                            </span>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fullscreen Navigation Drawer */}
      <div
        id="contact-mobile-drawer"
        className={`${styles.mobileMenu} ${menuOpen ? styles.isOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileMenuTop}>
          <span className={styles.mobileMenuBrand}>Ridam Satkar</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className={`${styles.menuToggle} ${styles.isOpen}`}
            aria-label="Close navigation menu"
          >
            <span className={styles.menuLine} aria-hidden="true" />
            <span className={styles.menuLine} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.mobileMenuLinks} aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileMenuLink}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className={styles.mobileMenuNum}>0{idx + 1}</span>
              <span>{link.label}</span>
              <span className={styles.mobileMenuArrow} aria-hidden="true">
                <ArrowUpRightIcon size={22} />
              </span>
            </Link>
          ))}
        </nav>

        <div className={styles.mobileMenuFooter}>
          <a
            href={RESUME_SRC}
            download="Ridam-Satkar-Resume.pdf"
            className={styles.mobileMenuCv}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>Download CV</span>
            <span className={styles.mobileCvArrow} aria-hidden="true">
              <ArrowUpRightIcon size={14} />
            </span>
          </a>

          <span className={styles.mobileMenuAvail}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>Available for work</span>
          </span>
        </div>
      </div>
    </section>
  );
}
