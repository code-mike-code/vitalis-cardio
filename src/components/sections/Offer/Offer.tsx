import { useState, useMemo, useRef, useEffect } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/hooks/useLanguage'
import { pricing } from '@/data'
import CtaButton from '@components/common/CtaButton/CtaButton'
import logoNfz from '@/assets/logo/logo-nfz.webp'
import logoLuxmed from '@/assets/logo/logo-luxmed.webp'
import offerImg1 from '@/assets/img/offer-1.webp'
import offerImg2 from '@/assets/img/offer-2.webp'
import offerImg3 from '@/assets/img/offer-3.webp'
import offerImg4 from '@/assets/img/offer-4.webp'
import styles from './Offer.module.scss'
import { waveSpans } from '@/utils/waveSpans'
import { replaceAbbreviations } from '@/utils/replaceAbbreviations'

const PARTNER_NFZ_COLOR = '#003399'
const PARTNER_LUXMED_COLOR = '#00A551'

const areaKeys = ['clinics', 'usg', 'rehab', 'aesthetic'] as const

const areaImages: Record<typeof areaKeys[number], string> = {
  clinics: offerImg1,
  usg: offerImg2,
  rehab: offerImg3,
  aesthetic: offerImg4,
}


function Offer() {
  const { t, language } = useLanguage()
  const langKey = language !== 'pl' ? language as 'en' | 'ua' : null
  const localizedPricing = useMemo(() => pricing.map(category => {
    const catTr = langKey ? category.translations?.[langKey] : undefined
    return {
      ...category,
      title: catTr?.title ?? category.title,
      sections: category.sections?.map((section, si) => {
        const secTr = catTr?.sections?.[si]
        return {
          ...section,
          subtitle: secTr?.subtitle ?? section.subtitle,
          note: secTr?.note ?? section.note,
          items: section.items.map((item, ii) => ({
            ...item,
            name: secTr?.items?.[ii]?.name ?? item.name,
          })),
        }
      }),
    }
  }), [langKey])
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal<HTMLDivElement>(0.2)

  const pricingVideoRef   = useRef<HTMLVideoElement>(null)
  const pricingSectionRef = useRef<HTMLDivElement>(null)
  const [pricingVideoLoaded, setPricingVideoLoaded] = useState(false)

  useEffect(() => {
    const section = pricingSectionRef.current
    const video   = pricingVideoRef.current
    if (!section) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video && !pricingVideoLoaded) {
          video.load()
          video.play().catch(() => {})
          setPricingVideoLoaded(true)
        } else if (video && pricingVideoLoaded) {
          video.play().catch(() => {})
        }
      } else {
        video?.pause()
      }
    }, { threshold: 0.1 })
    obs.observe(section)
    return () => obs.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pricingVideoLoaded])

  function toggleAccordion(key: string) {
    setOpenIds(prev => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <section className={styles.offer} id="offer">
      <div className={styles.container}>

        {/* ── Heading ──────────────────────────────────────────────── */}
        <div className={styles.headingWrap} ref={headingRef}>
          <h2
            className={styles.heading}
            aria-label={`${t('offer.headingPart1')} ${t('offer.headingPart2')} ${t('offer.headingPart3')} ${t('offer.headingPart4')} ${t('offer.headingPart5')}`}
          >
            <span className={`${styles.headingRow} ${styles.row1}`}>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart1'), 0, styles.waveChar, styles.waveWrap)}
              </span>
              <span className={`${styles.textLarge} ${styles.mobileOnly}`}>
                {headingVisible && waveSpans(t('offer.headingPart2'), 0.05, styles.waveChar, styles.waveWrap)}
              </span>
            </span>

            <span className={`${styles.headingRow} ${styles.row2} ${styles.desktopOnly}`}>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart2'), 0.1, styles.waveChar, styles.waveWrap)}
              </span>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart3'), 0.15, styles.waveChar, styles.waveWrap)}
              </span>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart4'), 0.2, styles.waveChar, styles.waveWrap)}
              </span>
            </span>

            <span className={`${styles.headingRow} ${styles.row2} ${styles.mobileOnly}`}>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart3'), 0.1, styles.waveChar, styles.waveWrap)}
              </span>
            </span>

            <span className={`${styles.headingRow} ${styles.row2} ${styles.mobileOnly}`}>
              <span className={styles.textLarge}>
                {headingVisible && waveSpans(t('offer.headingPart4'), 0.15, styles.waveChar, styles.waveWrap)}
              </span>
            </span>

            <span className={`${styles.headingRow} ${styles.row3}`}>
              <span className={styles.textSmall}>
                {headingVisible && waveSpans(t('offer.headingPart5'), 0.25, styles.waveChar, styles.waveWrap)}
              </span>
            </span>
          </h2>
        </div>

        {/* ── Service areas ────────────────────────────────────────── */}
        <div className={styles.areas}>
          {areaKeys.map(key => (
            <div key={key} className={styles.areaCard}>
              <div className={styles.areaImageWrap}>
                <img
                  src={areaImages[key]}
                  alt=""
                  className={styles.areaImage}
                  aria-hidden="true"
                  loading="lazy"
                />
              </div>
              <div className={styles.areaContent}>
                <h3 className={styles.areaTitle}>{t(`offer.${key}Title`)}</h3>
                <p className={styles.areaDesc}>{t(`offer.${key}Desc`)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Pricing ───────────────────────────────────────────────── */}
        <div className={styles.pricingSection} id="pricing" ref={pricingSectionRef}>
          {/* Video background */}
          <video
            ref={pricingVideoRef}
            className={styles.pricingVideo}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          >
            {/* Replace path with the target video file */}
            <source src="/video/pricing-bg.mp4" type="video/mp4" />
          </video>
          <div className={styles.pricingOverlay} aria-hidden="true" />

          <div className={styles.pricingContent}>
            <div className={styles.pricingHeader}>
              <span className={styles.pricingLabel}>{t('offer.pricingSubheading')}</span>
              <h3 className={styles.pricingHeading}>{t('offer.pricingHeading')}</h3>
            </div>

            <div className={styles.pricingCtaWrap}>
              <CtaButton to="/specjalizacje" variant="primary" size="lg">
                {t('offer.pricingCta')}
              </CtaButton>
            </div>

            <div className={styles.accordion}>
              {localizedPricing.map(category => (
                <div key={category.id} className={styles.pricingGroup}>

                  {/* ── Section heading (styled like a button, no toggle) ────── */}
                  <h3 className={styles.groupHeader}>{category.title}</h3>

                  {/* ── Subsection accordions ────────────────────────────────── */}
                  {category.sections?.map((section, si) => {
                    const key = `${category.id}-${si}`
                    const isOpen = openIds.has(key)
                    const isHovered = hoveredKey === key

                    return (
                      <div
                        key={key}
                        className={`${styles.accordionItem} ${isOpen ? styles.open : ''}`}
                      >
                        <button
                          id={`pricing-trigger-${key}`}
                          className={styles.accordionTrigger}
                          onClick={() => toggleAccordion(key)}
                          onMouseEnter={() => setHoveredKey(key)}
                          onMouseLeave={() => setHoveredKey(null)}
                          aria-expanded={isOpen}
                          aria-controls={`pricing-body-${key}`}
                        >
                          <span className={styles.accordionTitle} aria-label={section.subtitle}>
                            {section.subtitle.split('').map((char, i) => (
                              <span
                                key={`${isHovered ? 'w' : 's'}-${i}`}
                                className={styles.titleCharClip}
                              >
                                <span
                                  className={isHovered ? styles.titleCharWave : styles.titleChar}
                                  style={isHovered ? { animationDelay: `${(i * 0.025).toFixed(3)}s` } : undefined}
                                >
                                  {char === ' ' ? '\u00A0' : char}
                                </span>
                              </span>
                            ))}
                          </span>
                          <span className={styles.accordionArrow} aria-hidden="true">→</span>
                        </button>

                        <div
                          id={`pricing-body-${key}`}
                          role="region"
                          aria-labelledby={`pricing-trigger-${key}`}
                          className={styles.accordionBody}
                        >
                          <div className={styles.accordionBodyInner}>
                            {section.note && (
                              <p className={styles.priceNote}>{section.note}</p>
                            )}
                            <ul className={styles.priceList}>
                              {section.items.map((item) => (
                                <li key={item.name} className={styles.priceItem}>
                                  {section.slug ? (
                                    <Link
                                      to={`/specjalizacje/${section.slug}/umow-wizyte`}
                                      aria-label={`${t('common.bookAppointment')}: ${item.name}`}
                                    >
                                      <span className={styles.priceName}>{item.name}</span>
                                      <span className={styles.priceValue}>{item.price}</span>
                                    </Link>
                                  ) : (
                                    <>
                                      <span className={styles.priceName}>{item.name}</span>
                                      <span className={styles.priceValue}>{item.price}</span>
                                    </>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Partner cards ──────────────────────────────────────────── */}
        <div className={styles.partnerCards}>

          <Link to="/partnerzy/nfz" className={styles.partnerCard}>
            <div className={styles.partnerAccent} style={{ background: PARTNER_NFZ_COLOR }} />
            <div className={styles.partnerLogoWrap}>
              <img src={logoNfz} alt="NFZ" className={styles.logoNfz} />
            </div>
            <div className={styles.partnerBody}>
              <h3 className={styles.partnerTitle}>{replaceAbbreviations(t('offer.partnerNfzTitle'))}</h3>
              <p className={styles.partnerDesc}>{t('offer.partnerNfzDesc')}</p>
            </div>
            <span className={styles.partnerCta}>
              {t('offer.partnerLearnMore')}
              <span className={styles.partnerCtaArrow}>→</span>
            </span>
          </Link>

          <Link to="/partnerzy/luxmed" className={styles.partnerCard}>
            <div className={styles.partnerAccent} style={{ background: PARTNER_LUXMED_COLOR }} />
            <div className={styles.partnerLogoWrap}>
              <img src={logoLuxmed} alt="LuxMed" className={styles.logoLuxmed} />
            </div>
            <div className={styles.partnerBody}>
              <h3 className={styles.partnerTitle}>{replaceAbbreviations(t('offer.partnerLuxmedTitle'))}</h3>
              <p className={styles.partnerDesc}>{t('offer.partnerLuxmedDesc')}</p>
            </div>
            <span className={styles.partnerCta}>
              {t('offer.partnerLearnMore')}
              <span className={styles.partnerCtaArrow}>→</span>
            </span>
          </Link>

        </div>

      </div>
    </section>
  )
}

export default Offer
