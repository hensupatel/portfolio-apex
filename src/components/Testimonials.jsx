import { useState } from 'react'

const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

const slides = [
  {
    img: `${CDN}/694b85d1129b549c7a31610a_testimonial-1.jpg`,
    no: '[001]',
    quote: 'From the very beginning, the team showed a deep understanding of our vision. Their design thinking, attention to detail, and seamless execution resulted in a website that truly represents our brand and performs exceptionally well.',
    name: 'Ethan Brooks',
    role: 'Creative Director',
  },
  {
    img: `${CDN}/6968f805538ac3a3249c2d3e_Rectangle%2027.webp`,
    no: '[002]',
    quote: 'The entire process was smooth, transparent, and well-organized. Communication was clear at every stage, and the final outcome exceeded our expectations in both design quality and functionality.',
    name: 'Lucas Turner',
    role: 'Product Designer',
  },
  {
    img: `${CDN}/695de94e2b4bc7cb77deba06_168af3abcddc04c64874217064843273_testimonial-3.jpg`,
    no: '[003]',
    quote: 'What impressed us most was their ability to handle both design and development flawlessly. The final product feels modern, fast, and user-focused. We couldn\'t be happier with the results.',
    name: 'Noah Bennett',
    role: 'Marketing Manager',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a === 0 ? slides.length - 1 : a - 1))
  const next = () => setActive((a) => (a === slides.length - 1 ? 0 : a + 1))

  const slide = slides[active]

  return (
    <section id="Testimonial-Section" className="testimonial-section">
      <div className="container">
        <div className="testimonial-wrapper">
          <div className="testimonial-top-content">
            <div className="testimonial-subtitle-box">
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
                <div className="tag-text nav-menu-label subtitle-anim">[006] Testimonial</div>
              </div>
            </div>
            <div className="testimonial-title-box">
              <div className="section-title-wrap color-change-anim">
                <h2 className="section-title">Trusted by Leading</h2>
                <div className="section-title two">Brands</div>
              </div>
            </div>
          </div>

          <div className="testimonial-content">
            <div className="testimonial-slider">
              <div className="testimonial-slide">
                <div className="testimonial-slide-img-box">
                  <img
                    src={slide.img}
                    loading="lazy"
                    alt="Testimonial Author"
                    className="testimonial-slide-img"
                  />
                  <div className="tag-text testimonial-slide-number">{slide.no}</div>
                </div>
                <div className="testimonial-slide-content">
                  <p className="text-body testimonial-slide-des">{slide.quote}</p>
                  <div className="testimonial-slide-author">
                    <div className="text-subtitle testimonial-slide-author-name">{slide.name}</div>
                    <div className="text-body testimonial-slide-author-role">{slide.role}</div>
                  </div>
                </div>
              </div>

              {/* Arrows */}
              <div className="testimonial-slide-arrow-content">
                <div className="testimonial-slide-arrow-box" onClick={prev} style={{ cursor: 'pointer' }}>
                  <img
                    src={`${CDN}/694b898fd0a4108d85232473_leftVector.svg`}
                    loading="lazy"
                    alt="icon"
                    className="testimonial-slide-arrow"
                  />
                </div>
                <div className="testimonial-slide-arrow-box" onClick={next} style={{ cursor: 'pointer' }}>
                  <img
                    src={`${CDN}/694b898f44af10d47d2954a2_rightVector.svg`}
                    loading="lazy"
                    alt="icon"
                    className="testimonial-slide-arrow"
                  />
                </div>
              </div>

              {/* Dots nav */}
              <div className="testimonial-slider-nav">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className={`testimonial-slide-nav-item${i === active ? ' active' : ''}`}
                    onClick={() => setActive(i)}
                    style={{ cursor: 'pointer' }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
