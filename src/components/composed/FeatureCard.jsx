// Extracted from local content; copy, links and visual variants arrive through props.


export default function FeatureCard({ content }) {
  const { details } = content
  return (
    <div {...content.divProps}>
      {content.divSpace}
      <span {...content.spanProps}>
        {content.spanSpace}
        <svg {...content.svgProps}>
          {content.svgSpace}
          <path {...content.pathProps}>
            {content.pathSpace}
          </path>
          {content.svgSpace2}
        </svg>
        {content.spanSpace2}
      </span>
      {content.divSpace2}
      <h3 {...content.h3Props}>
        {content.h3Space}
        {content.cardTitle}
        {content.h3Space2}
      </h3>
      {content.divSpace3}
      {details && <p><strong>{details.headline}</strong></p>}
      <p {...content.pProps}>
        {content.pSpace}
        {content.description}
        {content.pSpace2}
      </p>
      {details && (
        <ul className="capability-tags" aria-label="Includes">
          {details.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      )}
      {content.divSpace4}
    </div>
  )
}
