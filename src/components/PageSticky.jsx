const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'

export default function PageSticky() {
  return (
    <div className="page-sticky">
      <div className="page-sticky-inner">
        {/* Sticky social links */}
        <div className="sticky-social-link-box">
          {[
            { href: 'https://www.linkedin.com/', wid: 'cb98f725-eb5c-75fc-3537-279c0e2d6615', icon: '6937e547256739747c083437_LinkedIn.svg', iconTwo: '6937e856ab825dd59430ab58_LinkedIn-.svg' },
            { href: 'https://www.reddit.com/', wid: 'cb98f725-eb5c-75fc-3537-279c0e2d6618', icon: '6937e546da5a80ef0d716f93_Discord.svg', iconTwo: '6937e8569a9faea1a0f1ddd3_discord-.svg' },
            { href: 'https://www.facebook.com/', wid: 'cb98f725-eb5c-75fc-3537-279c0e2d661b', icon: '6937e546fda9801d52ea35d0_Fb.svg', iconTwo: '6937e85516aef11e9e3c3d32_fb-.svg' },
            { href: 'https://x.com/', wid: 'cb98f725-eb5c-75fc-3537-279c0e2d6621', icon: '6937e546516bc9d06cab0ebc_Twitter.svg', iconTwo: '6937e8558adb83d7fd1c8554_Twitter-.svg' },
          ].map(({ href, wid, icon, iconTwo }) => (
            <a
              key={href}
              data-w-id={wid}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="social-link-item w-inline-block"
            >
              <img src={`${CDN}/${icon}`} loading="lazy" style={{ opacity: 0 }} alt="Icon" className="social-link-icon" />
              <img src={`${CDN}/${iconTwo}`} loading="lazy" alt="Icon" className="social-link-icon-two" />
            </a>
          ))}
        </div>

        {/* Sticky section nav */}
        <div className="header-sticky-menu">
          <div className="sticky-menu-box">
            {[
              { href: '#CTA-Section', label: 'CTA' },
              { href: '#FAQs-Section', label: 'FAQ' },
              { href: '#Testimonial-Section', label: 'Review' },
              { href: '#Works-Section', label: 'Works' },
              { href: '#Service-Section', label: 'Services' },
              { href: '#Benefits-Section', label: 'Benefits' },
              { href: '#Home-About-Section', label: 'About' },
              { href: '#Home-Hero-Section', label: 'Home' },
            ].map(({ href, label }) => (
              <a key={href} href={href} className="sticky-menu-link w-inline-block">
                <div>{label}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
