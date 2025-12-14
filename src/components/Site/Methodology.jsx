import { useEffect, useRef } from 'react'
import './Methodology.css'
import { useLanguage } from '../../context/LanguageContext'

const Methodology = () => {
    const timelineRef = useRef(null)
    const { t } = useLanguage()

    const steps = [
        {
            number: "1",
            title: t('methodology_step1_title'),
            desc: t('methodology_step1_desc')
        },
        {
            number: "2",
            title: t('methodology_step2_title'),
            desc: t('methodology_step2_desc')
        },
        {
            number: "3",
            title: t('methodology_step3_title'),
            desc: t('methodology_step3_desc')
        },
        {
            number: "4",
            title: t('methodology_step4_title'),
            desc: t('methodology_step4_desc')
        }
    ]

    useEffect(() => {
        const handleScroll = () => {
            const timeline = timelineRef.current
            if (!timeline) return

            const rect = timeline.getBoundingClientRect()
            const windowHeight = window.innerHeight
            const sectionHeight = rect.height

            // Start animating when section enters view
            // 0% when top of section is at 60% viewport (a bit later)

            const startOffset = windowHeight * 0.6
            const relativeY = startOffset - rect.top

            // Calculate progress (clamped between 0 and 1)
            // Use full section height as distance for smoother fill
            let progress = Math.min(Math.max(relativeY / sectionHeight, 0), 1)

            // Update line height
            const progressLine = document.getElementById('methodology-progress')
            if (progressLine) {
                progressLine.style.height = `${progress * 100}%`
            }

            // Update dots
            // Thresholds for 4 steps: 0.1, 0.35, 0.60, 0.85
            const thresholds = [0.1, 0.35, 0.6, 0.85]

            const dots = document.querySelectorAll('.step-dot')
            dots.forEach((dot, index) => {
                if (progress > thresholds[index]) {
                    dot.classList.add('active')
                } else {
                    dot.classList.remove('active')
                }
            })
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll() // Initial check
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <section className="methodology" id="methodology">
            <div className="container" ref={timelineRef}>
                <h2 className="section-title text-center reveal-on-scroll">{t('methodology_title')}</h2>
                <p className="section-subtitle text-center reveal-on-scroll delay-100">{t('methodology_subtitle')}</p>

                <div className="methodology-timeline">
                    {/* Central Line */}
                    <div className="timeline-line-container">
                        <div className="timeline-line-bg"></div>
                        <div className="timeline-line-progress" id="methodology-progress"></div>
                    </div>

                    <div className="steps-grid reveal-on-scroll delay-200">
                        {steps.map((step, index) => (
                            <div key={index} className="step-card-wrapper">
                                <div className={`step-dot step-dot-${index + 1}`}></div>
                                <div className="step-card">
                                    <div className="step-number">{step.number}</div>
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Methodology
