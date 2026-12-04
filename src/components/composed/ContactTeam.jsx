export default function ContactTeam({ teams }) {
  return (
    <div className="routes">
      {teams.map(({ label, email, icon }) => (
        <div className="route" key={email}>
          <span className="icb sm">
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={icon} />
            </svg>
          </span>
          <div>
            <b>{label}</b>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ContactTeamSection({ content }) {
  return (
    <section className="office-teams" aria-labelledby="h-other">
      <h2 className="h3d" id="h-other">{content.heading}</h2>
      <p className="muted">{content.description}</p>
      <p><a href={content.phone.href}>{content.phone.label}</a></p>
      <div className="office-list">
        {content.teams.map(({ label, email, icon }) => (
          <article className="office" key={email}>
            <div className="city">
              <span className="icb sm">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={icon} />
                </svg>
              </span>
              <b>{label}</b>
            </div>
            <a className="dir" href={`mailto:${email}`}>{email}</a>
          </article>
        ))}
      </div>
    </section>
  )
}
