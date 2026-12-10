export default function ProcessSteps({ content }) {
  return (
    <ol className="steps steps-with-icons" style={{ '--steps-columns': content.length }} role="list">
      {content.map(({ title, description, icon, colorClass }) => (
        <li className="step" key={title}>
          <span className={`step-icon ${colorClass}`} aria-hidden="true">
            <svg className="ic" viewBox="0 0 24 24" focusable="false">
              <path d={icon} />
            </svg>
          </span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  )
}
