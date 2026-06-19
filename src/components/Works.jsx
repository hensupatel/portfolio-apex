import { Link } from 'react-router-dom'

const CDN_WORKS = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf27412f'
const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const LOTTIE_DOT = `${CDN}/693e446bae14be12d61e5924_Artboard_1_44_-cleaned.json`

const works = [
  {
    wid: '919414de-ed76-81ca-95f0-d0bd59071929',
    side: 'left',
    img: '695e51ce21e259196701ec32_project-01.jpg',
    slug: 'growthpulse-campaign',
    no: '[001] Digital Marketing',
    title: 'GrowthPulse Campaign',
    desc: 'Targeted ads delivering consistent engagement and measurable growth.',
  },
  {
    wid: '9519e305-bb27-1ddc-683d-bf92344a8e99',
    side: 'right',
    img: '695362b6dacfe8969b1b86de_works-2.jpg',
    slug: 'novamark-rebranding',
    no: '[002] Brand Identity',
    title: 'NovaMark Rebranding',
    desc: 'Complete visual identity refresh for stronger brand recognition.',
  },
  {
    wid: '29f59fec-7215-d80e-ed8e-c0334e0fd4eb',
    side: 'left',
    img: '69535d18c82025165f59540c_works-3.jpg',
    slug: 'flowease-app-ui',
    no: '[003] UI/UX Design',
    title: 'FlowEase App UI',
    desc: 'Intuitive mobile interface designed for smooth user journeys.',
  },
  {
    wid: 'ea15834c-77e9-34b0-2cc1-a5f83bf4b039',
    side: 'right',
    img: '69535d3affd059d3511891ae_works-4.jpg',
    slug: 'pixelforge-website',
    no: '[004] Web Development',
    title: 'PixelForge Website',
    desc: 'Fast, modern website built for performance and scalability.',
  },
]

export default function Works() {
  return (
    <section id="Works-Section" className="home-works-section">
      <div className="container">
        <div className="works-wrapper">
          <div className="works-top-content">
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
              <div className="tag-text nav-menu-label subtitle-anim">[005] Works</div>
            </div>
            <div className="section-title-wrap color-change-anim">
              <h2 className="section-title">Work Built To Inspire </h2>
              <div className="section-title two">And Perform</div>
            </div>
          </div>

          <div className="works-content">
            {works.map(({ wid, side, img, slug, no, title, desc }) => (
              <div key={wid} data-w-id={wid} className="works-collection-list-wrapper w-dyn-list">
                <div role="list" className="works-collection-list w-dyn-items">
                  <div data-w-id={wid} role="listitem" className="works-collection-item w-dyn-item">
                    <div className={`work-card ${side}`}>
                      <Link to={`/works/${slug}`} className="work-card-img-box w-inline-block">
                        <img src={`${CDN_WORKS}/${img}`} loading="lazy" alt="Work Banner" className="work-card-img" />
                        <div className="work-card-img-overlay"></div>
                        <div style={{ opacity: 0 }} className="work-mouse-hover">
                          <div className="text-body-two work-mouse-hover-text">Details</div>
                        </div>
                      </Link>
                      <div className="work-card-content">
                        <div className="tag-text work-card-subtitle">{no}</div>
                        <Link to={`/works/${slug}`} className="work-card-title-wrap w-inline-block">
                          <h2 className="work-card-title">{title}</h2>
                        </Link>
                        <p className="text-body work-card-des">{desc}</p>
                      </div>
                      <div className="work-card-background"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
