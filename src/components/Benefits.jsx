const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`
const BG_IMG = `${CDN}/693816c1b3a72e43430ca782_Benefits-bg.png`

const benefits = [
  {
    wid: '33989a50-260f-4b09-a2ec-2053a16596e8',
    cardClass: 'first-card',
    icon: '69381423a331b781d3530ea1_Benefits-1.svg',
    no: '[001]',
    title: 'Strategic Creativity',
    desc: 'Smart, research-driven design decisions that help your brand grow effectively.',
  },
  {
    wid: '827d4210-2952-d21d-0481-c7614bb1c956',
    cardClass: 'second-card',
    icon: '69381423f5dcfd8b1c0cfa9c_Benefits-2.svg',
    no: '[002]',
    title: 'Modern Aesthetics',
    desc: 'Clean, visually appealing designs crafted to elevate your brand identity.',
  },
  {
    wid: 'cca40852-9879-4584-a3ee-185f36d58211',
    cardClass: 'third-card',
    icon: '69381423594ae8278cd252ec_Benefits-3.svg',
    no: '[003]',
    title: 'Fast Delivery',
    desc: 'Quick turnaround without compromising the quality of your final output.',
  },
  {
    wid: '01e1aaa1-044a-feee-fe1f-ea0d6f61e24d',
    cardClass: 'fourth-card',
    icon: '69381423535dce9e9d625d0f_Benefits-4.svg',
    no: '[004]',
    title: 'Client Focused',
    desc: 'A smooth, transparent workflow built around your needs and satisfaction.',
  },
]

export default function Benefits() {
  return (
    <section id="Benefits-Section" className="benefits-section">
      <div className="container">
        <div data-w-id="7eec5960-ae04-487e-65f1-899c93d9d5ba" className="benefits-wrapper">
          <div className="benefits-top-content">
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
              <div className="tag-text nav-menu-label subtitle-anim">[003] Benefits</div>
            </div>
            <div className="section-title-box">
              <div className="section-title-wrap color-change-anim">
                <h2 className="section-title">The Benefits Of Working </h2>
                <div className="section-title two">With Us</div>
              </div>
            </div>
          </div>

          <div className="benefits-content-wrap">
            <div className="benefits-content">
              {benefits.map(({ wid, cardClass, icon, no, title, desc }) => (
                <div key={wid} data-w-id={wid} className={`benefit-card ${cardClass}`}>
                  <div className="benefit-card-inner">
                    <div className="benefit-img-box">
                      <img src={`${CDN}/${icon}`} loading="lazy" alt="Icon" className="benefit-img" />
                    </div>
                    <div className="tag-text benefit-card-no">{no}</div>
                    <div className="benefit-card-info-box">
                      <div className="benefit-card-title">{title}</div>
                      <p className="text-body benefit-card-des">{desc}</p>
                    </div>
                  </div>
                  <div style={{ opacity: 0 }} className="benefit-card-bg-box">
                    <img src={BG_IMG} loading="lazy" alt="background" className="benefit-card-bg-img" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
