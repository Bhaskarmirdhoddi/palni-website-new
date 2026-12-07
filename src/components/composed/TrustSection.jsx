export default function TrustSection({ content }) {
  const { id, heading, description, logos } = content
  const headingId = `h-${id}`

  return (
    <section className="sec tight trust-sec" id={id} data-tone="night" aria-labelledby={headingId}>
      <div className="wrap trust-head">
        <h2 id={headingId}>{heading}</h2>
        <p className="lead">{description}</p>
      </div>
      <div className="logo-marquee">
        <ul className="lm-track" aria-label="Clients">
          {logos.map(({ src, alt }) => (
            <li key={src}><img src={src} alt={alt} decoding="async" /></li>
          ))}
        </ul>
        <ul className="lm-track" aria-hidden="true">
          {logos.map(({ src }) => (
            <li key={src}><img src={src} alt="" decoding="async" /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
