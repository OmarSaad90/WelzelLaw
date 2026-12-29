'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import InnerPageHero from '../components/InnerPageHero'
import heroImg from '../assets/images/service-fees/hero.jpg'
import { FIRM } from '../data/firm'
import {
  BUSINESS_FEE_GROUPS,
  CONTRACT_REVIEW,
  FGC_PLANS,
  FGC_TERMS,
  HOME_FEES,
  HOME_FEES_EXCLUDED,
  PAYMENT_SCHEDULES,
  type FeeGroup,
  type PaymentSchedule,
} from '../data/serviceFees'

const ease = [0.16, 1, 0.3, 1] as const

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: 'Send us a message',
    body: <>Use our <Link href="/contact" className="sf-inline-link">Contact page</Link> to tell us, in general terms, what you need.</>,
  },
  { title: 'We check for conflicts', body: 'We make sure we are able to act for you.' },
  { title: 'We confirm by email', body: 'You receive the scope of the engagement and your quote to approve.' },
  { title: 'You sign, we begin', body: 'Work starts once the Legal Services Agreement is signed and any payment due at signing is made.' },
]

export default function ServiceFees() {
  return (
    <main className="sf-page-main">
      <InnerPageHero
        image={heroImg}
        imageAlt="Hands typing on a laptop while holding a card"
        eyebrow={FIRM.name}
        title="Service Fees"
        subtitle="Clear fees for our most requested services, not a complete list."
        variant="overlay"
      />

      {/* ── INTRO ─────────────────────────────────────────── */}
      <section className="fgc-intro">
        <div className="about-container fgc-intro-grid">
          <Reveal>
            <h2 className="fgc-intro-heading">Know the cost before we begin</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="fgc-intro-body">
              Calling a lawyer can be stressful enough without wondering what it will cost. We believe you should be able to ask for legal help without worrying about the bill.
            </p>
            <p className="fgc-intro-body">
              If you don&apos;t see what you need, ask us and we will provide you with a quote.
            </p>
            <ul className="about-svc-bullets sf-promises">
              <li>
                <span className="about-svc-dot" />
                <span><strong>You approve the cost first.</strong> We send you a written quote, valid for 30 days. No work begins until you approve it.</span>
              </li>
              <li>
                <span className="about-svc-dot" />
                <span><strong>All fees are in Canadian dollars.</strong> Taxes, government filing fees and other disbursements are extra, and are listed separately in your quote.</span>
              </li>
            </ul>
            <Link href="/contact" className="sf-btn">Request a quote</Link>
          </Reveal>
        </div>
      </section>

      {/* ── FRACTIONAL GENERAL COUNSEL ────────────────────── */}
      <FeeSection title="Fractional General Counsel" lead="Senior legal support for your business, for a fixed monthly fee.">
        <Reveal className="sf-plans">
          {FGC_PLANS.map((plan) => (
            <div key={plan.name} className="sf-plan">
              <h3 className="sf-group-title">{plan.name}</h3>
              <p className="sf-price">{plan.monthlyFee}</p>
              <p className="sf-price-unit">per month + tax</p>
              <p className="sf-plan-hours">{plan.hours}</p>
              <p className="sf-plan-for">{plan.bestFor}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <dl className="sf-terms">
            {FGC_TERMS.map((term) => (
              <div key={term.label}>
                <dt>{term.label}</dt>
                <dd>{term.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </FeeSection>

      {/* ── BUSINESS LAW ──────────────────────────────────── */}
      <FeeSection
        title="Business Law Services"
        lead="Where a range is shown, your fee depends on the number of pages of the document, the number of parties and the complexity of the work. Your quote will confirm the exact amount."
      >
        <Reveal className="sf-feature">
          <div>
            <h3 className="sf-group-title">{CONTRACT_REVIEW.name}</h3>
            <p className="sf-feature-covers">{CONTRACT_REVIEW.covers}</p>
          </div>
          <p className="sf-price">{CONTRACT_REVIEW.fee}</p>
        </Reveal>
        <div className="sf-groups">
          {BUSINESS_FEE_GROUPS.map((group) => <FeeList key={group.title} group={group} />)}
        </div>
      </FeeSection>

      {/* ── HOMES ─────────────────────────────────────────── */}
      <FeeSection title="Buying or selling a home" lead="Send us your Agreement of Purchase and Sale and we will send you a quote.">
        <div className="sf-groups">
          {HOME_FEES.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.12}>
              <h3 className="sf-group-title">{item.name}</h3>
              <p className="sf-price">{item.fee}</p>
              <p className="about-svc-body">{item.covers}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="sf-excluded"><strong>Not included in these fees:</strong> {HOME_FEES_EXCLUDED}</p>
        </Reveal>
      </FeeSection>

      {/* ── PAYMENT ───────────────────────────────────────── */}
      <FeeSection title="When you pay" lead="Payments made before the work is done are held in our trust account until the work is completed and billed.">
        <div className="sf-groups">
          {PAYMENT_SCHEDULES.map((schedule) => <PaymentBar key={schedule.title} schedule={schedule} />)}
        </div>
      </FeeSection>

      {/* ── STEPS ─────────────────────────────────────────── */}
      <FeeSection title="How to get started">
        <ol className="sf-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1}>
                <h3 className="sf-step-title">{step.title}</h3>
                <p className="about-svc-body">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Link href="/contact" className="sf-btn">Contact us</Link>
        <p className="sf-fine-print">
          Sending a message does not create a lawyer-client relationship. Please do not include sensitive or confidential information.
        </p>
      </FeeSection>
    </main>
  )
}

/* ── Building blocks ─────────────────────────────────────────── */

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function FeeSection({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="sf-section">
      <div className="about-container">
        <Reveal className="sf-section-header">
          <div className="about-svc-bar" />
          <h2 className="about-services-heading">{title}</h2>
          {lead && <p className="sf-lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function FeeList({ group }: { group: FeeGroup }) {
  return (
    <Reveal>
      <h3 className="sf-group-title">{group.title}</h3>
      <dl className="sf-fee-list">
        {group.items.map((item) => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd className="sf-fee">{item.fee}</dd>
            <dd className="sf-covers">{item.covers}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}

function PaymentBar({ schedule }: { schedule: PaymentSchedule }) {
  return (
    <Reveal>
      <h3 className="sf-group-title">{schedule.title}</h3>
      <ul className="sf-bar">
        {schedule.stages.map((stage) => (
          <li key={stage.when} style={{ flexGrow: stage.share }}>
            <strong>{stage.label}</strong>
            <span>{stage.when}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
