const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

function CounterDigit({ digits, className }) {
  return (
    <div className="counter">
      <div className={`counter-train ${className || ''}`}>
        {digits.map((d, i) => (
          <div key={i} className="counter-item-count-big">{d}</div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="Home-About-Section" className="home-about-section">
      <div className="container">
        <div className="home-about-wrapper">
          <div className="home-about-top">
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
              <div className="tag-text nav-menu-label subtitle-anim">[002] About Us</div>
            </div>
            <div className="about-title-wrap color-change-anim">
              <h2 className="about-title">
                We Blend Creativity And Strategy To Craft Meaningful Brand Experiences That Inspire.
              </h2>
            </div>
            <div data-w-id="04f66038-82f4-2dcf-f3eb-767aa759dcea" style={{ opacity: 0 }} className="about-button">
              <a data-w-id="2a3c14cb-f568-19da-0c27-d7a0c25dcb86" href="/about" className="secondary-button-box w-inline-block">
                <div className="secondary-button-text-block">
                  <div className="button-text secondary-button-text relative">More About Us</div>
                  <div className="button-text secondary-button-text absolute">More About Us</div>
                </div>
                <div className="secondary-button-overlay"></div>
              </a>
            </div>
          </div>

          <div className="home-about-bottom">
            {/* Big counter — Years of Experience */}
            <div data-w-id="2495c179-27f3-3218-014a-fba1f6c75a48" style={{ opacity: 0 }} className="home-about-bottom-left">
              <div data-w-id="dcda332d-c6de-fb3c-9aee-0ad38bf40a37" className="counter-number left-big">
                <div className="counter">
                  <div className="counter-train">
                    {[9,8,7,6,0].map((d,i) => <div key={i} className="counter-item-count-big">{d}</div>)}
                  </div>
                  <div className="counter-train">
                    {[1,2,3,4,5].map((d,i) => <div key={i} className="counter-item-count-big">{d}</div>)}
                  </div>
                </div>
                <div className="counter">
                  <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>
                    {[0,4,3,2,1].map((d,i) => <div key={i} className="counter-item-count-big counter-number-big">{d}</div>)}
                  </div>
                  <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>
                    {[0,6,7,0,9].map((d,i) => <div key={i} className="counter-item-count-big">{d}</div>)}
                  </div>
                </div>
                <div className="counter-item-count-big">+</div>
              </div>
              <div className="text-body counter-number-des">Years of Experience</div>
            </div>

            {/* Right stats */}
            <div className="home-about-bottom-right">
              <p data-w-id="66dc1e51-5045-b871-d7bf-ffad940f3984" style={{ opacity: 0 }} className="text-body about-des">
                Fluinto Creative blends strategy, design, and storytelling to help brands stand out
                in a crowded digital world. We turn ideas into visually powerful experiences that
                deliver real impact.
              </p>
              <div data-w-id="0db9ce06-803d-58ba-8613-aa957629b4f5" style={{ opacity: 0 }} className="about-bottom-counter">
                {/* Projects Completed */}
                <div className="about-bottom-counter-item">
                  <div data-w-id="0ad45d88-6a80-bb48-36e9-062a56721395" className="counter-number">
                    <div className="counter">
                      <div className="counter-train">{[9,8,7,6,0].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                      <div className="counter-train">{[3,2,3,4,5].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                    </div>
                    <div className="counter">
                      <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>{[2,4,3,2,1].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                      <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>{[0,6,7,0,9].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                    </div>
                    <div className="counter">
                      <div className="counter-train">{[9,8,7,6,0].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                      <div className="counter-train">{[0,2,3,4,5].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                    </div>
                    <div className="counter-item-count">+</div>
                  </div>
                  <div className="text-body counter-number-des">Projects Completed</div>
                </div>
                {/* Brand Partners */}
                <div className="about-bottom-counter-item">
                  <div data-w-id="177d7a7f-7642-632b-4b7f-7f5332460e75" className="counter-number">
                    <div className="counter">
                      <div className="counter-train">{[9,8,7,6,0].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                      <div className="counter-train">{[4,2,3,4,5].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                    </div>
                    <div className="counter">
                      <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>{[0,4,3,2,1].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                      <div className="counter-train-two" style={{ transform: 'translate3d(0,-100%,0)' }}>{[0,6,7,0,9].map((d,i)=><div key={i} className="counter-item-count">{d}</div>)}</div>
                    </div>
                    <div className="counter-item-count">+</div>
                  </div>
                  <div className="text-body counter-number-des">Brand Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
