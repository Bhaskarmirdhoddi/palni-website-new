// Extracted from local content; copy, links and visual variants arrive through props.
export default function PracticeNavigationVariant2({ content }) {
  return (
    <div {...content.divProps}>
      {content.divSpace}
      <a {...content.aProps}>
        {content.aSpace}
        <span {...content.spanProps}>
          {content.spanSpace}
          <svg {...content.svgProps}>
            <path {...content.pathProps} />
            <path {...content.highlightProps} />
          </svg>
          {content.spanSpace2}
        </span>
        {content.aSpace2}
        <span {...content.spanProps2}>
          {content.spanSpace3}
          <b {...content.bProps}>
            {content.bSpace}
            {content.label}
            {content.bSpace2}
          </b>
          {content.spanSpace4}
          <span {...content.spanProps3}>
            {content.spanSpace5}
            {content.label2}
            {content.spanSpace6}
          </span>
          {content.spanSpace7}
        </span>
        {content.aSpace3}
      </a>
    </div>
  )
}
