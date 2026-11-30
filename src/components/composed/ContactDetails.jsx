// Extracted from local content; copy, links and visual variants arrive through props.


export default function ContactDetails({ content }) {
  return (
    <div {...content.divProps}>
      {content.divSpace}
      <a {...content.aProps}>
        {content.aSpace}
        <svg {...content.svgProps}>
          {content.svgSpace}
          <path {...content.pathProps}>
            {content.pathSpace}
          </path>
          {content.svgSpace2}
        </svg>
        {content.aSpace2}
        {content.linkLabel}
        {content.aSpace3}
      </a>
      {content.divSpace2}
      <span {...content.spanProps}>
        {content.spanSpace}
        <svg {...content.svgProps2}>
          {content.svgSpace3}
          <path {...content.pathProps2}>
            {content.pathSpace2}
          </path>
          {content.svgSpace4}
        </svg>
        {content.spanSpace2}
        {content.label}
        {content.spanSpace3}
      </span>
    </div>
  )
}
