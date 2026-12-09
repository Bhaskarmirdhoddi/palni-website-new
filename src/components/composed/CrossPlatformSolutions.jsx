export default function CrossPlatformSolutions({ content }) {
  return (
    <div className="cross-platform" role="group" aria-labelledby="h-cross-platform">
      <div className="sec-head">
        <h3 id="h-cross-platform">{content.heading}</h3>
        <p className="lead">{content.description}</p>
      </div>
      <div className="currents">
        {content.cards.map(({ href, title, description, linkLabel, colorClass, field, fieldColors }) => (
          <a className={`current ${colorClass}`} href={href} key={href}>
            <canvas data-field={field} data-colors={fieldColors} data-density=".6" aria-hidden="true" />
            <div className="body">
              <h4 className="name">{title}</h4>
              <p>{description}</p>
              <span className="link">{linkLabel}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
