import { useState } from 'react'
import { Link } from 'react-router-dom'

const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-wrapper">
          {/* Top: logo + HR + subtitle */}
          <div className="footer-top">
            <Link to="/" className="footer-logo-wrap w-inline-block w--current">
              <img
                src={`${CDN}/6937c619f78594ca11da4a7e_head-logo.svg`}
                loading="lazy"
                alt="Logo"
                className="footer-logo"
              />
            </Link>
            <div data-w-id="833b89f9-8fd5-089b-418c-aa19043c3119" className="footer-hr"></div>
            <div className="footer-subtitle">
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
                <div className="tag-text nav-menu-label subtitle-anim">[000] Since 2009</div>
              </div>
            </div>
          </div>

          {/* Middle: description + form + nav links */}
          <div className="footer-middle">
            <div className="footer-middle-left">
              <p className="text-subtitle footer-des color-change-anim">
                Fluinto Creative crafts engaging brand experiences through creativity, design, and
                technology to help businesses connect with their audience.
              </p>
              <div data-w-id="833b89f9-8fd5-089b-418c-aa19043c3121" className="footer-form-box">
                <div className="text-body footer-form-title">Subscribe to our newsletter</div>
                <div id="Footer-Form-Block" className="footer-form-block w-form">
                  {!submitted ? (
                    <form
                      id="email-form"
                      name="email-form"
                      className="footer-form"
                      onSubmit={handleSubmit}
                    >
                      <input
                        className="footer-form-input w-input"
                        maxLength="256"
                        name="email"
                        placeholder="Write Your Email"
                        type="email"
                        id="footer-email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <input
                        type="submit"
                        className="button-text footer-submit-button w-button"
                        value="Subscribe"
                      />
                    </form>
                  ) : (
                    <div className="success-message w-form-done" style={{ display: 'block' }}>
                      <div className="text-body">Thank you! Your submission has been received!</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="footer-menu-box">
              <div data-w-id="833b89f9-8fd5-089b-418c-aa19043c312f" className="footer-menu-item">
                <div className="button-text footer-menu-label">Pages</div>
                {[
                  { href: '/', label: 'Home' },
                  { href: '/about', label: 'About' },
                  { href: '/works', label: 'Works' },
                  { href: '/blogs', label: 'Blogs' },
                  { href: '/contact', label: 'Contact' },
                ].map(({ href, label }) => (
                  <Link key={href} to={href} className="text-body footer-menu-link w-inline-block">
                    <div>{label}</div>
                  </Link>
                ))}
              </div>

              <div data-w-id="833b89f9-8fd5-089b-418c-aa19043c3141" className="footer-menu-item">
                <div className="button-text footer-menu-label">Utility Pages</div>
                {[
                  { href: '/utility-pages/changelog', label: 'Changelog' },
                  { href: '/utility-pages/style-guide', label: 'Style Guide' },
                  { href: '/utility-pages/licenses', label: 'Licenses' },
                  { href: '/utility-pages/instructions', label: 'Instructions' },
                ].map(({ href, label }) => (
                  <a key={href} href={href} className="text-body footer-menu-link w-inline-block">
                    <div>{label}</div>
                  </a>
                ))}
              </div>

              <div data-w-id="833b89f9-8fd5-089b-418c-aa19043c314d" className="footer-menu-item">
                <div className="button-text footer-menu-label">Location</div>
                <div className="text-body footer-menu-text">742 Evergreen Terrace, Springfield, USA</div>
              </div>
            </div>
          </div>

          {/* Big footer title */}
          <div className="footer-title-wrap">
            <div className="footer-title">Fluinto</div>
          </div>

          {/* Bottom credits */}
          <div className="footer-bottom-box">
            <div className="text-body footer-bottom-text">
              Design by <a href="https://flowdevz.com/" className="footer-bottom-link">Flowdevz</a>
            </div>
            <div className="text-body footer-bottom-text">
              Powered by <a href="https://webflow.com" className="footer-bottom-link">Webflow</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
