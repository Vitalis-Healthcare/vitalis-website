import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import TrustBar from '@/components/TrustBar'
import Footer from '@/components/Footer'
import CTASection from '@/components/CTASection'
import { locations, getLocation } from '@/lib/data/locations'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const loc = getLocation(slug)
  if (!loc) return {}
  return {
    title: { absolute: loc.metaTitle },
    description: loc.metaDescription,
    alternates: { canonical: `/home-care/${slug}` },
    openGraph: { title: loc.metaTitle, description: loc.metaDescription },
  }
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params
  const loc = getLocation(slug)
  if (!loc) notFound()

  const { city, state, county, kind, tagline, intro, local, neighborhoods, hospitals, aging, faqs, relatedLocations } = loc
  const isCounty = kind === 'county'
  const place = isCounty ? `${city}, Maryland` : `${city}, ${state}`

  const trustItems = [
    { label: 'MDH OHCQ Licensed', value: 'RSA Level 3 · License #3879R' },
    { label: 'Regulated by', value: 'Maryland Dept. of Health' },
    { label: 'Network', value: 'CareScout Approved' },
    { label: isCounty ? 'Serving' : 'County', value: county },
    { label: 'Payment', value: 'VA · Medicaid · LTC · Private Pay' },
    { label: 'Call Us', value: '24 Hours · 7 Days' },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalBusiness', 'LocalBusiness'],
        name: 'Vitalis HealthCare Services',
        url: `https://www.vitalishealthcare.com/home-care/${slug}`,
        telephone: '+12407166874',
        email: 'team@vitalishealthcare.com',
        address: { '@type': 'PostalAddress', streetAddress: '8757 Georgia Avenue, Suite 440', addressLocality: 'Silver Spring', addressRegion: 'MD', postalCode: '20910', addressCountry: 'US' },
        areaServed: isCounty ? [`${county}, Maryland`] : [`${city}, Maryland`, `${county}, Maryland`],
        openingHours: 'Mo-Su 00:00-23:59',
        hasCredential: ['OHCQ License #3879R', 'Maryland Dept. of Health OHCQ License #3879R — RSA Level 3', 'CareScout Approved Provider'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vitalishealthcare.com/' },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://www.vitalishealthcare.com/home-care' },
          { '@type': 'ListItem', position: 3, name: `Home Care in ${place}`, item: `https://www.vitalishealthcare.com/home-care/${slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Nav />

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <a href="/">Home</a> &rsaquo; <a href="/home-care">Locations</a> &rsaquo; <span>Home Care in {place}</span>
      </div>

      {/* Hero */}
      <section className="hero-lp">
        <div className="hero-lp-inner">
          <div className="lp-badge">
            <span className="bdot" />
            Home Care · {isCounty ? place : `${place} · ${county}`}
          </div>
          <h1 style={{ fontFamily: 'var(--font-lora),Georgia,serif', fontSize: '42px', fontWeight: 500, lineHeight: 1.2, color: 'var(--text)', marginBottom: '18px' }}>
            Home Care in{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--g-bd)' }}>{place}</em>
          </h1>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--muted)', marginBottom: '28px', maxWidth: '640px' }}>
            {tagline}
          </p>
          <div style={{ display: 'flex', gap: '14px', marginBottom: '28px', flexWrap: 'wrap' }}>
            <a href="https://getcare.vitalishealthcare.com" className="btn-primary">Talk to Us Today — It&apos;s Free</a>
            <a href="tel:2407166874" className="btn-secondary">Call 240.716.6874</a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['MDH OHCQ Licensed #3879R', 'Maryland Dept. of Health Regulated', 'Over 550 clients since 2015', 'VA & Medicaid Accepted'].map((c) => (
              <span key={c} className="chip"><span className="cdot" />{c}</span>
            ))}
          </div>
        </div>
      </section>

      <TrustBar items={trustItems} />

      {/* About + local help */}
      <section className="sec">
        <div className="inner">
          <div className="two-col">
            <div>
              <p className="sec-label">Home care in {city}</p>
              <h2 className="sec-h">How we help in {city}</h2>
              {intro.map((p) => (
                <p key={p} className="sec-p" style={{ marginBottom: '16px' }}>{p}</p>
              ))}
              <p className="sec-p"><strong style={{ color: 'var(--g-bd)' }}>Areas covered:</strong> {neighborhoods}.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="card-green">
                <h3 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--g-bd)', marginBottom: '8px' }}>Local aging office</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--muted)' }}>
                  {aging.name}<br />{aging.address}<br />
                  <a href={`tel:${aging.phone.replace(/-/g, '')}`} style={{ color: 'var(--g-bd)', fontWeight: 500 }}>{aging.phone}</a>
                </p>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--muted)', marginTop: '8px' }}>Ask about local programs and Medicaid home care. The statewide line is Maryland Access Point, 844-627-5465.</p>
              </div>
              <div className="card-green">
                <h3 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--g-bd)', marginBottom: '8px' }}>{hospitals.length > 1 ? 'Nearby hospitals' : 'Nearby hospital'}</h3>
                <ul style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--muted)', paddingLeft: '18px', margin: 0 }}>
                  {hospitals.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--muted)', marginTop: '8px' }}>Call us before the discharge date and we can plan the first days at home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local detail */}
      <section className="sec sec-alt">
        <div className="inner">
          <p className="sec-label">What to know locally</p>
          <h2 className="sec-h">Care that fits {city}</h2>
          <div className="three-col" style={{ marginTop: '28px' }}>
            {local.map(({ heading, body }) => (
              <div key={heading} className="card">
                <h3 style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text)', marginBottom: '8px' }}>{heading}</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--muted)' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sec">
        <div className="inner">
          <p className="sec-label">Services in {city}</p>
          <h2 className="sec-h">Choose the help you need</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
            {[
              ['Companion care', '/services/companion-care'],
              ['Personal care', '/services/personal-care'],
              ['24-hour and live-in care', '/services/24-hour-care'],
              ['Medicaid Waiver home care', '/services/medicaid-waiver'],
              ['Dementia care', '/conditions/dementia'],
              ['Cancer recovery care', '/conditions/cancer-recovery'],
              ['After surgery', '/conditions/post-surgery'],
              ['Stroke recovery', '/conditions/stroke'],
              ['Fall prevention', '/conditions/fall-prevention'],
            ].map(([label, href]) => (
              <a key={href} href={href} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--g-lt)', borderRadius: '10px', border: '1px solid #c0dd97', padding: '14px 18px', fontSize: '15px', fontWeight: 500, color: 'var(--g-bd)' }}>
                <span className="cdot" />{label} &rarr;
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec sec-alt">
        <div className="inner">
          <div className="two-col">
            <div>
              <p className="sec-label">Common questions</p>
              <h2 className="sec-h">Questions about home care in {city}</h2>
              <p className="sec-p" style={{ marginBottom: '24px' }}>Not sure where to begin? Call us 24 hours a day, 7 days a week, or send us a WhatsApp message. No obligation, no pressure.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="tel:2407166874" className="btn-primary" style={{ maxWidth: '240px', textAlign: 'center' }}>Call 240.716.6874</a>
                <a href="https://wa.me/12027796027" className="btn-wa" style={{ maxWidth: '240px' }}>WhatsApp Us</a>
              </div>
            </div>
            <div className="faq-list">
              {faqs.map(({ q, a }) => (
                <div key={q} className="faq-item">
                  <div className="faq-q">{q}</div>
                  <p className="faq-a">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection heading={`Ready to get started in ${city}?`} body="Call us, WhatsApp us, or fill out a short form. We'll answer your questions and arrange a free care consultation — usually the same day." />

      {/* Related */}
      <section className="sec">
        <div className="inner-wide">
          <p className="sec-label">Also serving</p>
          <h2 className="sec-h">Nearby areas</h2>
          <div className="related-grid">
            {relatedLocations.map(({ city: rc, slug: rs }) => (
              <div key={rs} className="related-card">
                <div className="related-type">Location</div>
                <div className="related-h">Home Care in {rc}</div>
                <a className="related-lnk" href={`/home-care/${rs}`}>Home care in {rc} →</a>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '20px', fontSize: '14px' }}><a href="/home-care" style={{ color: 'var(--g-bd)', fontWeight: 500 }}>See all the areas we serve &rarr;</a></p>
        </div>
      </section>

      <Footer />
    </>
  )
}
