import { Link } from 'react-router-dom'
import Header from '../components/Header'
import LineBackground from '../components/LineBackground'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

const CDN = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116'
const CDN_WORKS = 'https://cdn.prod.website-files.com/6936a440dd0b97f4bf27412f'
const BG_IMG = `${CDN}/693816c1b3a72e43430ca782_Benefits-bg.png`

const designSteps = [
  { no: '[Step - 001]', title: 'Research', desc: 'Competitive analysis + user expectations.', cardClass: 'first-card' },
  { no: '[Step - 002]', title: 'Wireframing', desc: 'Low-fidelity flows to structure information.', cardClass: 'second-card' },
  { no: '[Step - 003]', title: 'UI Design', desc: 'Creating a modern design system with clean components.', cardClass: 'third-card' },
  { no: '[Step - 004]', title: 'Prototype', desc: 'Interactive prototype showcasing the full flow.', cardClass: 'fourth-card' },
]

const workImages = [
  '6953937de8ca284077a3f23a_work-details-1.jpg',
  '6953937d1e25daa02714d4a1_work-details-2.jpg',
  '6953937d0e98731ab9efe854_work-details-3.jpg',
]

export default function ProjectDetail() {
  return (
    <>
      <Header />
      <div className="body-content">
        <div className="page-sticky">
          <div className="page-sticky-inner">
            <div className="sticky-social-link-box">
              {[
                { href: 'https://www.linkedin.com/', icon: '6937e547256739747c083437_LinkedIn.svg', iconTwo: '6937e856ab825dd59430ab58_LinkedIn-.svg' },
                { href: 'https://www.reddit.com/', icon: '6937e546da5a80ef0d716f93_Discord.svg', iconTwo: '6937e8569a9faea1a0f1ddd3_discord-.svg' },
                { href: 'https://www.facebook.com/', icon: '6937e546fda9801d52ea35d0_Fb.svg', iconTwo: '6937e85516aef11e9e3c3d32_fb-.svg' },
                { href: 'https://x.com/', icon: '6937e546516bc9d06cab0ebc_Twitter.svg', iconTwo: '6937e8558adb83d7fd1c8554_Twitter-.svg' },
              ].map(({ href, icon, iconTwo }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="social-link-item w-inline-block">
                  <img src={`${CDN}/${icon}`} loading="lazy" style={{ opacity: 0 }} alt="Icon" className="social-link-icon" />
                  <img src={`${CDN}/${iconTwo}`} loading="lazy" alt="Icon" className="social-link-icon-two" />
                </a>
              ))}
            </div>
            <div className="sticky-menu-box"></div>
          </div>
        </div>

        <div className="page-content">
          <LineBackground />

          {/* Project detail section */}
          <section className="works-details-section">
            <div className="container">
              <div className="works-details-wrapper">
                {/* Top: image + info */}
                <div className="works-details-top">
                  <div className="work-img-box">
                    <img
                      src={`${CDN_WORKS}/695e51ce21e259196701ec32_project-01.jpg`}
                      loading="lazy"
                      style={{ opacity: 0 }}
                      data-w-id="c2857b7c-61ee-02b8-b0c2-9e7241d01744"
                      alt="Work Card Banner"
                      className="work-img"
                    />
                  </div>
                  <div className="work-card-info-box">
                    <div className="work-card-info-top">
                      <div className="tag-text work-card-subtitle text-anim-pl">[001] Digital Marketing</div>
                      <div className="tag-text work-card-subtitle text-anim-pl">January 7, 2026</div>
                    </div>
                    <h1 className="work-card-title opacity-one">GrowthPulse Campaign</h1>
                    <p className="text-body work-card-des color-change-anim">
                      Targeted ads delivering consistent engagement and measurable growth.
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="works-details-content">
                  {/* Rich text block */}
                  <div data-w-id="4b2c6c60-c1f8-e2d2-40f9-dd4c95aba87d" style={{ opacity: 0 }} className="works-details-item">
                    <div className="work-rich-text rich-text-anim w-richtext">
                      <h4>GrowthPulse Campaign</h4>
                      <p>
                        FlowEase is a productivity mobile app that helps users manage tasks with clarity and ease.
                        The client wanted a minimal, modern, distraction-free interface with intuitive navigation
                        and clean visual hierarchy. Our goal was to create an experience that feels fast, simple,
                        and enjoyable for everyday use.
                      </p>
                      <h4>Key Data</h4>
                      <ul role="list">
                        <li>Client: <code>FlowEase</code></li>
                        <li>Industry: <code>Productivity / Mobile App</code></li>
                        <li>Project Type: <code>UI/UX Design</code></li>
                        <li>Timeline: <code>4 Weeks</code></li>
                        <li>Date: <code>04 June, 2025</code></li>
                      </ul>
                      <h4>Understanding the Challenge</h4>
                      <p>
                        The original concept lacked structure, a consistent design system, and user-friendly flows.
                        Users struggled with task visibility, sorting options, and clarity in navigation.
                      </p>
                      <h4>What We Aimed to Achieve</h4>
                      <ul role="list">
                        <li>A clean interface with reduced cognitive load</li>
                        <li>Smooth navigation and quick access to essential actions</li>
                        <li>Strong visual hierarchy for improved task visibility</li>
                        <li>A warm, modern color palette that feels friendly and calming</li>
                      </ul>
                    </div>
                  </div>

                  {/* Design process */}
                  <div className="works-design-process-wrap">
                    <h2
                      data-w-id="a16453b9-9614-b156-4de3-58566f1ec57a"
                      style={{ opacity: 0 }}
                      className="works-details-item-title"
                    >
                      Design Process Section
                    </h2>
                    <div className="works-design-process-inner">
                      {designSteps.map(({ no, title, desc, cardClass }) => (
                        <div key={no} className={`benefit-card ${cardClass}`}>
                          <div className="benefit-card-inner">
                            <div className="tag-text works-design-process-no">{no}</div>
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

                  {/* Work images */}
                  <div className="works-img-box-wrap">
                    <div className="works-img-box-inner w-dyn-list">
                      <div role="list" className="works-img-box-list w-dyn-items">
                        {workImages.map((img, i) => (
                          <div key={i} style={{ opacity: 0 }} role="listitem" className="works-img-item w-dyn-item w-dyn-repeater-item">
                            <img
                              src={`${CDN_WORKS}/${img}`}
                              loading="lazy"
                              alt=""
                              className="works-img"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Final notes */}
                  <div data-w-id="c3bd0c6b-a73d-8ce5-b32b-c4d25c6b5386" style={{ opacity: 0 }} className="works-details-item">
                    <div className="work-rich-text rich-text-anim w-richtext">
                      <h4>Final UI Screens</h4>
                      <ul role="list">
                        <li>Home / Task List Screen</li>
                        <li>Add Task Popup / Form</li>
                        <li>Calendar View</li>
                        <li>Priority &amp; Category Filters</li>
                        <li>User Settings Page</li>
                      </ul>
                      <h4>What Makes This Design Stand Out</h4>
                      <ul role="list">
                        <li>Minimal Interface – <code>Clean, modern layout with high clarity.</code></li>
                        <li>Quick Actions – <code>Add, sort, and prioritize tasks in seconds.</code></li>
                        <li>Consistent UI System – <code>Reusable components for scalability.</code></li>
                        <li>Soft Color Palette – <code>A calming design that improves usability.</code></li>
                      </ul>
                      <h4>Outcome</h4>
                      <p>
                        The final design delivered a fluid and intuitive task management experience. User feedback
                        highlighted improved clarity, easier navigation, and a refreshed visual tone. The polished
                        UI allows FlowEase to stand confidently in the productivity app market.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <CTA />
        </div>
      </div>
      <Footer />
    </>
  )
}
