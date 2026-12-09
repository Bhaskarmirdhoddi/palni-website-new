// Extracted from local content; copy, links and visual variants arrive through props.


export default function HireSection({ content }) {
  return (
    <section {...content.sectionProps}>
      {content.sectionSpace}
      <div {...content.divProps}>
        {content.divSpace}
        <div {...content.divProps2}>
          {content.divSpace2}
          <div {...content.divProps3}>
            {content.divSpace3}
            <h2 {...content.h2Props}>
              {content.h2Space}
              {content.heading}
              {content.h2Space2}
            </h2>
            {content.divSpace4}
          </div>
          {content.divSpace5}
          {content.divSpace6}
        </div>
        {content.divSpace7}
        <ol {...content.olProps}>
          {content.olSpace}
          <li {...content.liProps}>
            {content.liSpace}
            <span {...content.spanProps}>
              {content.spanSpace}
              {content.label}
              {content.spanSpace2}
            </span>
            {content.liSpace2}
            {content.liSpace3}
            <h3 {...content.h3Props}>
              {content.h3Space}
              {content.cardTitle}
              {content.h3Space2}
            </h3>
            {content.liSpace4}
            <p {...content.pProps2}>
              {content.pSpace3}
              {content.description2}
              {content.pSpace4}
            </p>
            {content.liSpace5}
          </li>
          {content.olSpace2}
          <li {...content.liProps2}>
            {content.liSpace6}
            <span {...content.spanProps3}>
              {content.spanSpace6}
              {content.label3}
              {content.spanSpace7}
            </span>
            {content.liSpace7}
            {content.liSpace8}
            <h3 {...content.h3Props2}>
              {content.h3Space3}
              {content.cardTitle2}
              {content.h3Space4}
            </h3>
            {content.liSpace9}
            <p {...content.pProps3}>
              {content.pSpace5}
              {content.description3}
              {content.pSpace6}
            </p>
            {content.liSpace10}
          </li>
          {content.olSpace3}
          <li {...content.liProps3}>
            {content.liSpace11}
            <span {...content.spanProps5}>
              {content.spanSpace11}
              {content.label5}
              {content.spanSpace12}
            </span>
            {content.liSpace12}
            {content.liSpace13}
            <h3 {...content.h3Props3}>
              {content.h3Space5}
              {content.cardTitle3}
              {content.h3Space6}
            </h3>
            {content.liSpace14}
            <p {...content.pProps4}>
              {content.pSpace7}
              {content.description4}
              {content.pSpace8}
            </p>
            {content.liSpace15}
          </li>
          {content.olSpace4}
          <li {...content.liProps4}>
            {content.liSpace16}
            <span {...content.spanProps7}>
              {content.spanSpace16}
              {content.label7}
              {content.spanSpace17}
            </span>
            {content.liSpace17}
            {content.liSpace18}
            <h3 {...content.h3Props4}>
              {content.h3Space7}
              {content.cardTitle4}
              {content.h3Space8}
            </h3>
            {content.liSpace19}
            <p {...content.pProps5}>
              {content.pSpace9}
              {content.description5}
              {content.pSpace10}
            </p>
            {content.liSpace20}
          </li>
          {content.olSpace5}
        </ol>
        {content.divSpace8}
      </div>
      {content.sectionSpace2}
    </section>
  )
}
