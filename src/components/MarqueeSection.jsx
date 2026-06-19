const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'

const brandIcons = [
  '693905537bfc220b01b61727_Brand-1.svg',
  '69390553a47712a25f9a0f53_Brand-2.svg',
  '69390552b08c3d66f75e6f27_Brand-3.svg',
  '693905525192cceb792cc487_Brand-4.svg',
  '693905537bfc220b01b61727_Brand-1.svg',
  '693905528789535a780da45b_Brand-6.svg',
  '693905537bfc220b01b61727_Brand-1.svg',
  '69390553a47712a25f9a0f53_Brand-2.svg',
  '69390552b08c3d66f75e6f27_Brand-3.svg',
]

function MarqueePart() {
  return (
    <div className="marquee-part">
      {brandIcons.map((icon, i) => (
        <div className="marquee-item" key={i}>
          <div className="marquee-icon-box">
            <img loading="lazy" src={`${CDN}/${icon}`} alt="Icon" className="marquee-icon" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  return (
    <section
      id="Marquee-Section"
      data-w-id="827aa330-0863-c3ff-0109-7280fd446774"
      className="marquee-section"
    >
      <div className="container">
        <div className="marquee-wrapper">
          <div className="marquee">
            <div className="marquee-inner">
              <MarqueePart />
              <MarqueePart />
            </div>
          </div>
          <div className="marquee-overlay"></div>
        </div>
      </div>
    </section>
  )
}
