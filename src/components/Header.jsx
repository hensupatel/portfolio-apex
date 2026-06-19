import { Link } from 'react-router-dom'

const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

function LottieDot({ id }) {
  return (
    <div className="project-dot-box">
      <div
        className="project-dot"
        data-w-id={id}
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
  )
}

export default function Header() {
  return (
    <div className="header-box">
      {/* Hamburger / full-screen nav menu */}
      <div className="hamburger-menu">
        <div className="hamburger-menu-wrap">
          <div className="nav-menu-img">
            <div className="menu-open-logo-box">
              <img
                src={`${CDN}/6937d8180b02bd6df20bcf78_Menu-Openlogo.png`}
                loading="lazy"
                alt="Logo"
                className="menu-open-logo"
              />
            </div>
          </div>
          <div className="nav-menu-content">
            <div className="nav-menu-layout">
              <div className="nav-menu-top">
                {/* Nav links */}
                <div className="nav-menu-item">
                  <div className="nav-menu-label-wrap">
                    <LottieDot id="439171cc-38c2-e211-6cfa-a05c87bfa28d" />
                    <div className="tag-text nav-menu-label">[Menu]</div>
                  </div>
                  <div className="nav-menu-list">
                    {[
                      { href: '/', label: 'Home' },
                      { href: '/about', label: 'About' },
                      { href: '/works', label: 'Work' },
                      { href: '/blogs', label: 'Blog' },
                      { href: '/contact', label: 'Contact' },
                    ].map(({ href, label }) => (
                      <div className="nav-menu-link-wrap" key={label}>
                        <Link to={href} className="nav-menu-link w-inline-block">
                          <div>{label}</div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Let's Talk */}
                <div className="nav-menu-item">
                  <div className="nav-menu-label-wrap">
                    <LottieDot id="55ee4382-1848-6163-bebf-c656de243f8e" />
                    <div className="tag-text nav-menu-label">[Let's Talk]</div>
                  </div>
                  <div className="nav-menu-link-wrap">
                    <a href="mailto:example@gmail.com" className="nav-menu-link w-inline-block">
                      <div>example@gmail.com</div>
                    </a>
                  </div>
                </div>

                {/* Socials */}
                <div className="nav-menu-item">
                  <div className="nav-menu-label-wrap">
                    <LottieDot id="f96d4803-44ed-fa1a-b0fe-e3b028414d12" />
                    <div className="tag-text nav-menu-label">[Socials]</div>
                  </div>
                  <div className="nav-menu-link-wrap">
                    <div className="social-link-wrap">
                      {[
                        { href: 'https://www.linkedin.com/', icon: '6937e547256739747c083437_LinkedIn.svg', iconTwo: '6937e856ab825dd59430ab58_LinkedIn-.svg' },
                        { href: 'https://www.reddit.com/', icon: '6937e546da5a80ef0d716f93_Discord.svg', iconTwo: '6937e8569a9faea1a0f1ddd3_discord-.svg' },
                        { href: 'https://www.facebook.com/', icon: '6937e546fda9801d52ea35d0_Fb.svg', iconTwo: '6937e85516aef11e9e3c3d32_fb-.svg' },
                        { href: 'https://www.instagram.com/', icon: '6937e5464e961417be9d6884_Instagram.svg', iconTwo: '6937e856f924b23b7691d0a7_Instagram-.svg' },
                        { href: 'https://x.com/', icon: '6937e546516bc9d06cab0ebc_Twitter.svg', iconTwo: '6937e8558adb83d7fd1c8554_Twitter-.svg' },
                      ].map(({ href, icon, iconTwo }) => (
                        <a key={href} href={href} target="_blank" rel="noreferrer" className="social-link-item w-inline-block">
                          <img src={`${CDN}/${icon}`} loading="lazy" alt="Icon" className="social-link-icon" />
                          <img src={`${CDN}/${iconTwo}`} loading="lazy" alt="Icon" className="social-link-icon-two" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top header bar */}
      <header
        data-w-id="b4096ee3-1bcf-f279-1b14-c4a4988ce880"
        className="header-section"
      >
        <div className="header-wrapper">
          <div className="header-logo-img">
            <Link to="/" className="header-logo-inner w-inline-block w--current">
              <img
                loading="lazy"
                src={`${CDN}/6937c619f78594ca11da4a7e_head-logo.svg`}
                alt="Logo"
                className="header-logo-img"
              />
            </Link>
          </div>
          <div className="header-info">
            <div className="tag-text header-text">#1 Creative Design Agency</div>
          </div>
          <div className="header-right-box">
            <div className="header-button-box">
              <a
                data-w-id="66b17c0c-1540-3834-ac93-578c1260eea0"
                href="/contact"
                className="secondary-button-box header-btn w-inline-block"
              >
                <div className="secondary-button-text-block">
                  <div className="button-text secondary-button-text relative">Contact</div>
                  <div className="button-text secondary-button-text absolute">Contact</div>
                </div>
                <div className="secondary-button-overlay"></div>
              </a>
            </div>
            <div
              data-w-id="b4096ee3-1bcf-f279-1b14-c4a4988ce88d"
              className="nav-menu-button-wrap"
            >
              <div className="nav-menu-button-inner">
                <img
                  loading="lazy"
                  src={`${CDN}/6937c92cb55e38cdda9592eb_header-menu-icon.svg`}
                  alt="Icon"
                  className="nav-menu-btn-icon"
                />
                <img
                  src={`${CDN}/6937eb4c52be946c99dccc47_header-menu-cross.svg`}
                  loading="lazy"
                  alt="Icon"
                  className="nav-menu-btn-icon-two"
                />
              </div>
              <div className="nav-menu-button-text-wrap">
                <div className="button-text nav-menu-button-text relative">Menu</div>
                <div className="button-text nav-menu-button-text absolute">Close</div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}
