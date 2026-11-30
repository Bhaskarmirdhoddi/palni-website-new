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
    <section className="sec tight" aria-labelledby="h-other" data-tone="sf">
      <div className="wrap">
        <div className="office-teams">
          <h2 className="h3d" id="h-other">{content.heading}</h2>
          <p className="muted">{content.description}</p>
          <p><a href={content.phone.href}>{content.phone.label}</a></p>
          <ContactTeam teams={content.teams} />
        </div>
      </div>
    </section>
  )
}
