import { useState } from 'react'

const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`
const PLUS_ICON = `${CDN}/694289e90e206986c5f6b017_ic_outline-plus.svg`
const MINUS_ICON = `${CDN}/694289e98985d565e8d97682_ic_baseline-minus.svg`

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Fluinto Creative delivered exactly what our brand needed. Their design process was smooth, professional, and highly collaborative. The final result elevated our identity and improved how customers interact with our business.',
  },
  {
    question: 'What information do you need before starting a project?',
    answer: 'We need a clear understanding of your project goals, scope, timeline, budget, target audience, and any existing brand assets or references. This helps us plan effectively and deliver the best results.',
  },
  {
    question: 'Do you provide post-project support and revisions?',
    answer: 'Yes. We provide post-project support and include a set number of revisions to ensure everything meets your expectations. Ongoing support can also be arranged if needed.',
  },
  {
    question: 'Can you handle both design and development together?',
    answer: 'Yes. We handle both design and development in-house, ensuring a seamless workflow, consistent quality, and faster project delivery.',
  },
  {
    question: 'How do payments and milestones work?',
    answer: 'Payments are divided into clear milestones, typically starting with an upfront deposit, followed by payments at key project stages. This ensures transparency and smooth progress throughout the project.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="FAQs-Section" className="faqs-section">
      <div className="container">
        <div className="faqs-wrapper">
          <div className="faqs-top-content">
            <div data-w-id="c7fd82f0-e08a-d067-5914-56c19afc8b89" className="nav-menu-label-wrap">
              <div className="project-dot-box">
                <div
                  className="project-dot"
                  data-w-id="a05ab4f3-46ad-74a2-f867-fb7a1a2627a3"
                  data-animation-type="lottie"
                  data-src={LOTTIE_DOT}
                  data-loop="1" data-direction="1" data-autoplay="1"
                  data-is-ix2-target="0" data-renderer="svg"
                  data-default-duration="0" data-duration="3" data-loading="eager"
                ></div>
              </div>
              <div className="tag-text nav-menu-label subtitle-anim">[007] FAQs</div>
            </div>
            <div className="section-title-box">
              <div className="section-title-wrap color-change-anim">
                <h2 className="section-title">Answers to Common </h2>
                <div className="section-title two">Questions</div>
              </div>
            </div>
          </div>

          <div className="faq-content-wrap">
            <div style={{ opacity: 1 }} className="faqs-des-wrap">
              <p className="text-body faqs-des">
                Find clear answers to the most common questions our clients ask, helping you understand
                our process, services, and how we work.
              </p>
            </div>

            <div className="faqs-items-box">
              {faqs.map(({ question, answer }, i) => (
                <div
                  key={i}
                  style={{ opacity: 1 }}
                  className={`instruction-item w-dropdown${openIndex === i ? ' w--open' : ''}`}
                >
                  <div
                    className="faq-toggle w-dropdown-toggle"
                    onClick={() => toggle(i)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="faq-question-wrap">
                      <div className="faq-question-text">{question}</div>
                      <div className="faqs-icons-box">
                        <div className="faqs-icon-wrap" style={{ opacity: openIndex === i ? 0 : 1 }}>
                          <img src={PLUS_ICON} loading="lazy" alt="Icon" className="faqs-icon" />
                        </div>
                        <div className="faqs-icon-wrap minus" style={{ opacity: openIndex === i ? 1 : 0 }}>
                          <img src={MINUS_ICON} loading="lazy" alt="Icon" className="faqs-icon" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <nav
                    className="instruction-navigation w-dropdown-list"
                    style={{ height: openIndex === i ? 'auto' : '0px', overflow: 'hidden' }}
                  >
                    <div className="faq-answer-wrap">
                      <div className="faq-answer-block">
                        <p className="text-body faq-answer-text">{answer}</p>
                      </div>
                    </div>
                  </nav>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
