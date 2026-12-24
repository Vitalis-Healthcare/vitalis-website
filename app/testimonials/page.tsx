import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import TrustBar from '@/components/TrustBar'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import { Q } from '@/lib/data/survey-quotes'

export const metadata: Metadata = {
  title: { absolute: 'Vitalis HealthCare Reviews — What MD Families & Caregivers Say' },
  description: 'What Maryland families and caregivers say about Vitalis HealthCare, in their own words, plus our Best of Home Care awards.',
  alternates: { canonical: '/testimonials' },}

const clientTestimonials = [Q.bDavis, Q.myMom, Q.paycheck, Q.rest, Q.recommend, Q.encouraging, Q.comfortable, Q.madeHerDay, Q.extraMile]
const caregiverTestimonials = [Q.aAyala, Q.mArmelle, Q.bSampson, Q.bestCompany, Q.loveCompassion, Q.goodPlace]

const awards = [
  { year: '2024', title: 'Best of Home Care — Employer of Choice', body: 'Awarded for outstanding caregiver satisfaction ratings by Home Care Pulse, an independent satisfaction research firm. Third consecutive year.' },
  { year: '2023', title: 'Best of Home Care — Employer of Choice', body: 'Second consecutive year recognized for excellence in caregiver satisfaction and workplace culture across Maryland.' },
  { year: '2022', title: 'Best of Home Care — Employer of Choice', body: 'First year receiving this recognition — based on verified caregiver surveys and an OSAT score of 8.75+.' },
]

function TestiCard({ quote, who }: { quote: string; who: string }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '14px',
      border: '1px solid var(--border)',
      padding: '26px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      <p style={{
        fontFamily: 'var(--font-lora),Georgia,serif',
        fontSize: '15px',
        lineHeight: 1.75,
        color: 'var(--text)',
        fontStyle: 'italic',
        flex: 1,
      }}>
        &ldquo;{quote}&rdquo;
      </p>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
        <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--g-bd)' }}>{who}</div>
      </div>
    </div>
  )
}

export default function TestimonialsPage() {
  return (
    <>
      <Nav />
      <div className="breadcrumb">
        <a href="/">Home</a> &rsaquo; <span>Testimonials</span>
      </div>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg,#f0f7e8 0%,#e4f1d4 100%)', padding: '64px 48px 56px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
          <div className="lp-badge" style={{ marginBottom: '16px', display: 'inline-flex' }}>
            <span className="bdot" />4.5 Stars · 10 Google Reviews · 3× Best of Home Care
          </div>
          <h1 style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '42px', fontWeight: 500, lineHeight: 1.2, color: 'var(--text)', marginBottom: '16px' }}>
            What families and caregivers say about Vitalis
          </h1>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--muted)', maxWidth: '580px', marginInline: 'auto' }}>
            Real words from clients, family members and caregivers.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Stats bar */}
      <section style={{ background: 'var(--g-dk)', padding: '36px 48px' }}>
        <div className="testi-stats" style={{ maxWidth: '860px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px', textAlign: 'center' }}>
          {[
            { n: '4.5★', label: 'Google Rating' },
            { n: '10', label: 'Google Reviews' },
            { n: '3×', label: 'Best of Home Care Award' },
            { n: '550+', label: 'Clients Served Since 2015' },
          ].map(({ n, label }) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '32px', fontWeight: 500, color: '#c0dd97', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: '13px', color: '#639922', marginTop: '6px' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Client testimonials */}
      <section className="sec">
        <div className="inner-wide">
          <p className="sec-label">From our clients & families</p>
          <h2 className="sec-h" style={{ marginBottom: '10px' }}>What families say about the care their loved ones receive</h2>
          <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '32px' }}>
            The first two are letters from families, the first from our very first clients. The other quotes come from interviews by Activated Insights (formerly Home Care Pulse), an independent survey company, and each of those clients agreed that we may share their words.
          </p>
          <div style={{ marginBottom: '20px' }}>
            <TestiCard {...Q.harder} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <TestiCard {...Q.nicole} />
          </div>
          <div className="grid-3col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>
            {clientTestimonials.map((t, i) => (
              <TestiCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Caregiver testimonials */}
      <section className="sec sec-alt">
        <div className="inner-wide">
          <p className="sec-label">From our caregivers</p>
          <h2 className="sec-h" style={{ marginBottom: '10px' }}>What our caregivers say about working at Vitalis</h2>
          <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '32px' }}>
            Caregivers who feel valued provide better care. These are their words.
          </p>
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '20px' }}>
            {caregiverTestimonials.map((t, i) => (
              <TestiCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="sec" style={{ background: 'var(--g-lt)' }}>
        <div className="inner">
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
            <div>
              <p className="sec-label">Recognition</p>
              <h2 className="sec-h">Three years. Same result.</h2>
              <p className="sec-p" style={{ marginTop: '10px' }}>
                The Best of Home Care — Employer of Choice Award is based entirely on verified caregiver satisfaction surveys conducted by Home Care Pulse, an independent research firm. You can&apos;t buy it. You earn it by actually treating your caregivers well.
              </p>
              <p className="sec-p" style={{ marginTop: '12px' }}>
                We&apos;ve won it three years in a row. That consistency matters — it means the culture that earned it the first time is still the culture today.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {awards.map(({ year, title, body }) => (
                <div key={year} style={{ background: '#fff', borderRadius: '12px', border: '1px solid #c0dd97', padding: '20px 22px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '28px', fontWeight: 500, color: '#c0dd97', lineHeight: 1, flexShrink: 0 }}>{year}</div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text)', marginBottom: '4px' }}>{title}</div>
                    <p style={{ fontSize: '13px', lineHeight: 1.65, color: 'var(--muted)', margin: 0 }}>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leave a review CTA */}
      <section style={{ background: 'var(--g-dk)', padding: '64px 48px', textAlign: 'center' }}>
        <p style={{ fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.1em', color: '#97c459', marginBottom: '10px' }}>Share your experience</p>
        <h2 style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '34px', fontWeight: 500, color: '#eaf3de', marginBottom: '14px', lineHeight: 1.25 }}>
          Have you worked with Vitalis?
        </h2>
        <p style={{ fontSize: '15px', lineHeight: 1.8, color: '#97c459', maxWidth: '520px', marginInline: 'auto', marginBottom: '28px' }}>
          If Vitalis has made a difference for your family or in your career, we&apos;d be honoured to hear about it. Your review helps other families make one of the most important decisions they&apos;ll ever face.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://g.page/r/CVkkpnLsvh0VEBM/review"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--g)', color: '#fff', borderRadius: '8px', padding: '14px 28px', fontSize: '15px', fontWeight: 500, textDecoration: 'none' }}
          >
            Leave a Google Review
          </a>
          <a
            href="https://getcare.vitalishealthcare.com"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#c0dd97', border: '2px solid #3b6d11', borderRadius: '8px', padding: '14px 28px', fontSize: '15px', fontWeight: 500, textDecoration: 'none' }}
          >
            Request Home Care
          </a>
        </div>
      </section>

      <CTASection
        heading="Ready to experience the Vitalis difference?"
        body="Talk to our team — free, no obligation. We'll help you understand your options and find the right care for your loved one."
      />

      <Footer />
    </>
  )
}
