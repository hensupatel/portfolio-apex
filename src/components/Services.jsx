const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

const services = [
  {
    title: 'Brand Identity',
    image: `${CDN}/69426ed41a0b4dc7c719519f_9b4d65482333caed2452469090fd2045_Service-1.jpg`,
    desc: 'Building a strong, consistent brand that reflects your vision and connects with your audience.',
    activeClass: 'service-card-content-active',
    titleClass: 'service-card-title-active-wrap',
    titleEl: 'service-card-title-active',
    wid: null,
  },
  {
    title: 'UI/UX Design',
    image: `${CDN}/695e2d38a3718459e5753994_service-2.jpg`,
    desc: 'Designing intuitive and engaging user experiences that look great and feel effortless to use.',
    titleWid: 'ac09580f-80b8-fd4a-86fb-94680406873d',
    contentClass: 'service-card-content one',
  },
  {
    title: 'Digital Marketing',
    image: `${CDN}/695e2d385637bb157b007990_service-3.jpg`,
    desc: 'Driving growth through strategic campaigns that increase visibility, engagement, and conversions.',
    titleWid: '766d9899-f787-733a-2bbd-2387844a7fcc',
    contentClass: 'service-card-content two',
  },
  {
    title: 'Web Development',
    image: `${CDN}/695e2d38eebdd9c317d17d2f_service-4.jpg`,
    desc: 'Developing fast, scalable, and responsive websites tailored to your business goals.',
    titleWid: '464cce6a-c118-71ae-eaad-d9e4b95b6f05',
    contentClass: 'service-card-content three',
  },
]

export default function Services() {
  return (
    <section id="Service-Section" className="service-section">
      <div className="container">
        <div className="service-wrapper">
          <div className="service-top-content">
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
              <div className="tag-text nav-menu-label subtitle-anim">[004] Services</div>
            </div>
            <div className="section-title-box">
              <div className="section-title-wrap color-change-anim">
                <h2 className="section-title">Solutions To Elevate </h2>
                <div className="section-title two">Your Brand</div>
              </div>
            </div>
          </div>

          <div className="service-content">
            <div className="service-content-top">
              {/* Left: service titles */}
              <div data-w-id="8547bedd-7242-26f2-1639-dcb4f05884bc" style={{ opacity: 0 }} className="service-card-box-left">
                <div className="service-card-title-active-wrap">
                  <h2 className="service-card-title-active">Brand Identity</h2>
                </div>
                <div data-w-id="ac09580f-80b8-fd4a-86fb-94680406873d" className="service-card-title-wrap one">
                  <h2 className="service-card-title">UI/UX Design</h2>
                </div>
                <div data-w-id="766d9899-f787-733a-2bbd-2387844a7fcc" className="service-card-title-wrap two">
                  <h2 className="service-card-title">Digital Marketing</h2>
                </div>
                <div data-w-id="464cce6a-c118-71ae-eaad-d9e4b95b6f05" className="service-card-title-wrap three">
                  <h2 className="service-card-title">Web Development</h2>
                </div>
              </div>

              {/* Right: service content panels */}
              <div data-w-id="84542051-525f-df3e-1546-dc29684570ff" style={{ opacity: 0 }} className="service-card-box-right">
                <div className="service-card-content-active">
                  <div className="service-card-img-box">
                    <img src={services[0].image} loading="lazy" alt="Service" className="service-card-img" />
                  </div>
                  <p className="text-body service-card-des">{services[0].desc}</p>
                </div>
                {services.slice(1).map((s, i) => (
                  <div key={i} style={{ opacity: 0 }} className={s.contentClass}>
                    <div className="service-card-img-box">
                      <img src={s.image} loading="lazy" alt="Service" className="service-card-img" />
                    </div>
                    <p className="text-body service-card-des">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div data-w-id="4ad060ff-ec69-38ac-b7ac-a8b4d43c37f6" style={{ opacity: 0 }} className="service-button-box">
              <a href="/contact" data-w-id="9ee1c651-f857-1b45-e7b7-ec4190faf4ce" className="primary-button w-inline-block">
                <div className="primary-button-block">
                  <div className="primary-button-box relative">
                    <div className="primary-button-text"><div className="button-text">Book a Call</div></div>
                  </div>
                  <div className="primary-button-box absolute">
                    <div className="primary-button-text"><div className="button-text">Book a Call</div></div>
                  </div>
                </div>
                <div className="primary-button-overlay"></div>
              </a>
              <a data-w-id="2a3c14cb-f568-19da-0c27-d7a0c25dcb86" href="/about" className="secondary-button-box w-inline-block">
                <div className="secondary-button-text-block">
                  <div className="button-text secondary-button-text relative">More About Us</div>
                  <div className="button-text secondary-button-text absolute">More About Us</div>
                </div>
                <div className="secondary-button-overlay"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
