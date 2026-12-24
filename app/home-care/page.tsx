import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import TrustBar from '@/components/TrustBar'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import { locations } from '@/lib/data/locations'

const title = 'Areas We Serve in Maryland | Home Care | Vitalis HealthCare'
const description = 'Vitalis provides home care in Montgomery, Prince George\'s, Howard, Baltimore, Anne Arundel, Frederick and other Maryland counties. Find your area. Call 240.716.6874.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/home-care' },
  openGraph: { title, description },
}

export default function AreasPage() {
  const groups = [
    { label: 'Counties', heading: 'Home care by county', items: locations.filter((l) => l.kind === 'county') },
    { label: 'Cities and towns', heading: 'Home care by city', items: locations.filter((l) => l.kind === 'city') },
  ]
  return (
    <>
      <Nav />
      <div className="breadcrumb"><a href="/">Home</a> &rsaquo; <span>Areas We Serve</span></div>
      <section className="hero-lp">
        <div className="hero-lp-inner">
          <div className="lp-badge"><span className="bdot" />Maryland</div>
          <h1 style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '42px', fontWeight: 500, lineHeight: 1.2, color: 'var(--text)', marginBottom: '18px' }}>
            Where we provide <em style={{ fontStyle: 'italic', color: 'var(--g-bd)' }}>home care in Maryland</em>
          </h1>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--muted)', marginBottom: '28px', maxWidth: '640px' }}>
            Our office is in Silver Spring, and our caregivers live in the communities they serve. Choose your area for local hospitals, the aging office that can help you, and answers to common questions. If you do not see your town, call us and we will check.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href="https://getcare.vitalishealthcare.com" className="btn-primary">Request a Free Consultation</a>
            <a href="tel:2407166874" className="btn-secondary">Call 240.716.6874</a>
          </div>
        </div>
      </section>
      <TrustBar />
      {groups.map(({ label, heading, items }, i) => (
        <section key={label} className={i % 2 ? 'sec sec-alt' : 'sec'}>
          <div className="inner-wide">
            <p className="sec-label">{label}</p>
            <h2 className="sec-h">{heading}</h2>
            <div className="related-grid">
              {items.map((l) => (
                <div key={l.slug} className="related-card">
                  <div className="related-type">{l.kind === 'city' ? l.county : 'County'}</div>
                  <div className="related-h">{l.city}</div>
                  <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--muted)', marginBottom: '10px' }}>{l.tagline}</p>
                  <a className="related-lnk" href={`/home-care/${l.slug}`}>Home care in {l.city} →</a>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTASection />
      <Footer />
    </>
  )
}
