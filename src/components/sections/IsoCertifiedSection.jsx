export default function IsoCertifiedSection({ content }) {
  const { breadcrumb, heading, summary, credentials, detailsHeading, details, quote, closing } = content

  return (
    <>
      <section className="hero sub iso-hero" data-tone="brand" aria-labelledby="iso-heading">
        <canvas className="field" data-field="confluence" data-colors="sf,sn,db" data-density="0.45" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{breadcrumb}</span>
          </nav>
          <h1 id="iso-heading">{heading}</h1>
          <p className="lead">{summary}</p>
        </div>
      </section>
      <section className="sec iso-content" data-tone="night" aria-labelledby="iso-details-heading">
        <div className="wrap">
          <div className="tiles iso-credentials">
            {credentials.map(({ id, title, status, description, logo, icon }) => (
              <div className="tile" id={id} key={id}>
                <div className="iso-credential-mark">
                  {logo ? <img src={logo} alt="" width="56" height="56" /> : (
                    <span className="icb" aria-hidden="true">
                      <svg className="ic" viewBox="0 0 24 24" focusable="false"><path d={icon} /></svg>
                    </span>
                  )}
                </div>
                <div>
                  <h2>{title}</h2>
                  <p className="iso-credential-status">{status}</p>
                </div>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className="iso-details">
            <h2 id="iso-details-heading">{detailsHeading}</h2>
            {details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <blockquote className="iso-quote"><p>{quote}</p></blockquote>
            <p>{closing}</p>
          </div>
        </div>
      </section>
    </>
  )
}
