export default function Loader() {
  return (
    <div className="loader">
      <div className="loader-inner">
        <div className="loader-content">
          <div className="loader-logo-box">
            <img
              src="https://cdn.prod.website-files.com/6936a440dd0b97f4bf274116/6937c619f78594ca11da4a7e_head-logo.svg"
              loading="lazy"
              alt="logo"
              className="loader-logo"
            />
          </div>
          <div className="loader-line-wrap">
            <div className="loader-line">
              <div className="loader-line-absolute"></div>
            </div>
            <div className="text-subtitle loader-percent about_counter">100%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
