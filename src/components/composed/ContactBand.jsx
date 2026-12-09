// Extracted from local content; copy, links and visual variants arrive through props.


export default function ContactBand({ content }) {
  const primaryAction = (
    <a {...content.aProps}>
      {content.aSpace}
      {content.linkLabel}
      {content.aSpace2}
      {content.pathProps && (
        <svg {...content.svgProps}>
          {content.svgSpace}
          <path {...content.pathProps}>
            {content.pathSpace}
          </path>
          {content.svgSpace2}
        </svg>
      )}
      {content.aSpace3}
    </a>
  )

  return (
    <div {...content.divProps}>
      {content.divSpace}
      <span {...content.spanProps}>
        {content.spanSpace}
      </span>
      {content.divSpace2}
      <div {...content.divProps2}>
        {content.divSpace3}
        <h2 {...content.h2Props}>
          {content.h2Space}
          {content.heading}
          {content.h2Space2}
        </h2>
        {content.divSpace4}
        <p {...content.pProps}>
          {content.pSpace}
          {content.description}
          {content.pSpace2}
        </p>
        {content.divSpace5}
      </div>
      {content.divSpace6}
      {content.aProps2 ? (
        <div className="btns">
          {primaryAction}
          <a {...content.aProps2}>{content.linkLabel2}</a>
        </div>
      ) : primaryAction}
      {content.divSpace7}
    </div>
  )
}
