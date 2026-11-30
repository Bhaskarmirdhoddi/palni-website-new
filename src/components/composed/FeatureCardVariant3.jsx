// Extracted from local content; copy, links and visual variants arrive through props.


export default function FeatureCardVariant3({ content }) {
  return (
    <article {...content.articleProps}>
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
        {content.label}
        {content.spanSpace3}
      </span>
      <h3 {...content.h3Props}>
        {content.h3Space}
        {content.cardTitle}
        {content.h3Space2}
      </h3>
      <p {...content.pProps}>
        {content.pSpace}
        {content.description}
        {content.pSpace2}
      </p>
      <div {...content.divProps}>
        {content.divSpace}
        <b {...content.bProps}>
          {content.bSpace}
          {content.label2}
          {content.bSpace2}
        </b>
        {content.divSpace2}
        <span {...content.spanProps2}>
          {content.spanSpace4}
          {content.label3}
          {content.spanSpace5}
        </span>
        {content.divSpace3}
      </div>
    </article>
  )
}
