const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'

export default function CTA() {
  return (
    <section id="CTA-Section" className="cta-section">
      <div className="container">
        <div data-w-id="15ca5e88-8778-3820-5a3a-da3ba45aef08" className="cta-wrapper">
          <div className="cta-inner">
            <div className="cta-content">
              <div className="cta-title-box">
                <div className="section-title-wrap color-change-anim">
                  <h2 className="section-title">Let's Build Something </h2>
                  <div className="section-title two">Great</div>
                </div>
                <div className="cta-image-content">
                  <div className="cta-image-box left">
                    <img
                      src={`${CDN}/694bbc08d21bec791dc270e5_cta-1.png`}
                      loading="lazy"
                      alt="image"
                      className="cta-image"
                    />
                  </div>
                  <div className="cta-image-box right">
                    <img
                      src={`${CDN}/694bbc0796250d9043346111_cta-2.png`}
                      loading="lazy"
                      alt="image"
                      className="cta-image"
                    />
                  </div>
                </div>
              </div>

              <p data-w-id="15ca5e88-8778-3820-5a3a-da3ba45aef14" className="text-body cta-des">
                Tell us your goals, and we'll help you design the perfect creative solution.
              </p>

              <div data-w-id="15ca5e88-8778-3820-5a3a-da3ba45aef16" className="cta-button-box">
                <a
                  href="/contact"
                  data-w-id="9ee1c651-f857-1b45-e7b7-ec4190faf4ce"
                  className="primary-button w-inline-block"
                >
                  <div className="primary-button-block">
                    <div className="primary-button-box relative">
                      <div className="primary-button-text">
                        <div className="button-text">Book a Call</div>
                      </div>
                    </div>
                    <div className="primary-button-box absolute">
                      <div className="primary-button-text">
                        <div className="button-text">Book a Call</div>
                      </div>
                    </div>
                  </div>
                  <div className="primary-button-overlay"></div>
                </a>
                <a
                  data-w-id="2a3c14cb-f568-19da-0c27-d7a0c25dcb86"
                  href="/works"
                  className="secondary-button-box w-inline-block"
                >
                  <div className="secondary-button-text-block">
                    <div className="button-text secondary-button-text relative">Latest Projects</div>
                    <div className="button-text secondary-button-text absolute">Latest Projects</div>
                  </div>
                  <div className="secondary-button-overlay"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
