const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

export default function Hero() {
  return (
    <section id="Home-Hero-Section" className="home-hero-section">
      <div className="container">
        <div className="home-hero-wrapper">
          <div className="home-hero-top">
            <div className="home-hero-title-wrap">
              <h1 className="home-hero-title hero-title-first">DIGITAL</h1>
              <h1 className="home-hero-title mix-blend-mood hero-title-second">DIGITAL</h1>
            </div>
            <div className="nav-menu-label-wrap">
              <div className="project-dot-box">
                <div
                  className="project-dot"
                  data-w-id="f315de30-65d5-83d4-9350-a5e6a2836b9b"
                  data-animation-type="lottie"
                  data-src={LOTTIE_DOT}
                  data-loop="1"
                  data-direction="1"
                  data-autoplay="1"
                  data-is-ix2-target="0"
                  data-renderer="svg"
                  data-default-duration="0"
                  data-duration="3"
                  data-loading="eager"
                ></div>
              </div>
              <div className="tag-text nav-menu-label text-anim-pl">[001] Since 2009</div>
            </div>
          </div>

          <div className="home-hero-middle">
            <div className="home-hero-des-wrap">
              <p className="text-subtitle home-hero-des color-change-anim">
                Our mission is to craft immersive digital experiences that not only inspire users
                but also significantly enhance brand engagement in the online space.
              </p>
            </div>
            <div className="home-hero-title-two-wrap">
              <div className="home-hero-title-two">AGENCY</div>
            </div>
          </div>

          <div
            data-w-id="527e2297-c303-67c8-d39e-ede447d19eee"
            style={{ opacity: 0 }}
            className="home-hero-bottom"
          >
            <div className="hero-button-box">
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
            </div>

            <div className="home-hero-bottom-author-info">
              <div className="hero-author-box">
                <div
                  className="hero-author-img"
                  data-w-id="7427e7ea-e53b-6bfe-bec8-39ea3f2e7d47"
                  data-animation-type="lottie"
                  data-src={`${CDN}/69415777413a42bd0a175e8d_Artboard_1_45_-cleaned.json`}
                  data-loop="1"
                  data-direction="1"
                  data-autoplay="1"
                  data-is-ix2-target="0"
                  data-renderer="svg"
                  data-default-duration="0"
                  data-duration="3"
                  data-loading="eager"
                ></div>
              </div>
              <div className="hero-client-box">
                <div className="hero-client-box-top">
                  <div className="hero-client-star-wrap">
                    <div
                      className="hero-client-star"
                      data-w-id="ee9e86de-c997-b3e3-b6c7-bbd82a53c674"
                      data-animation-type="lottie"
                      data-src={`${CDN}/69423759bd7c170d4b581d1b_Artboard_1_46_-cleaned.json`}
                      data-loop="1"
                      data-direction="1"
                      data-autoplay="1"
                      data-is-ix2-target="0"
                      data-renderer="svg"
                      data-default-duration="0"
                      data-duration="3"
                      data-loading="eager"
                    ></div>
                  </div>
                  <div className="tag-text hero-client-number">4.9/5.0</div>
                </div>
                <div className="tag-text hero-client-number">
                  <span className="hero-client-number-span">200+</span> Happy Clients
                </div>
              </div>
            </div>
          </div>

          <div className="hero-banner-img-box">
            <img
              className="hero-banner-img"
              src={`${CDN}/695f015f037fa0e3d7f3317a_hero-alt.jpg`}
              alt="Hero Banner"
              style={{ opacity: 0 }}
              data-w-id="3cbd9534-1f02-7e94-549c-868f2bbebedf"
              loading="lazy"
              sizes="(max-width: 479px) 100vw, 239.9921875px"
              srcSet={`${CDN}/695f015f037fa0e3d7f3317a_hero-alt-p-500.jpg 500w, ${CDN}/695f015f037fa0e3d7f3317a_hero-alt.jpg 862w`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
