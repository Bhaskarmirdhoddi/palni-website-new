// Extracted from local content; copy, links and visual variants arrive through props.
import CrossPlatformSolutions from './CrossPlatformSolutions'

export default function ServicesSection({ content }) {
  return (
    <section {...content.sectionProps}>
      {content.sectionSpace}
      <div {...content.divProps}>
        {content.divSpace}
        <div {...content.divProps2}>
          {content.divSpace2}
          <h2 {...content.h2Props}>
            {content.h2Space}
            {content.heading}
            {content.h2Space2}
            <br {...content.brProps} />
            {content.h2Space3}
            {content.heading2}
            {content.h2Space4}
          </h2>
          {content.divSpace3}
          <p {...content.pProps}>
            {content.pSpace}
            {content.description}
            {content.pSpace2}
          </p>
          {content.divSpace4}
        </div>
        {content.divSpace5}
        <div {...content.divProps3}>
          {content.divSpace6}
          <a {...content.aProps}>
            {content.aSpace}
            <canvas {...content.canvasProps}>
              {content.canvasSpace}
            </canvas>
            {content.aSpace2}
            <div {...content.divProps4}>
              {content.divSpace7}
              <h3 {...content.h3Props}>
                {content.h3Space}
                {content.cardTitle}
                {content.h3Space2}
              </h3>
              {content.divSpace8}
              <p {...content.pProps2}>
                {content.pSpace3}
                {content.description2}
                {content.pSpace4}
              </p>
              {content.divSpace9}
              <span {...content.spanProps}>
                {content.spanSpace}
                {content.label}
                {content.spanSpace2}
              </span>
              {content.divSpace10}
            </div>
            {content.aSpace3}
          </a>
          {content.divSpace11}
          <a {...content.aProps2}>
            {content.aSpace4}
            <canvas {...content.canvasProps2}>
              {content.canvasSpace2}
            </canvas>
            {content.aSpace5}
            <div {...content.divProps5}>
              {content.divSpace12}
              <h3 {...content.h3Props2}>
                {content.h3Space3}
                {content.cardTitle2}
                {content.h3Space4}
              </h3>
              {content.divSpace13}
              <p {...content.pProps3}>
                {content.pSpace5}
                {content.description3}
                {content.pSpace6}
              </p>
              {content.divSpace14}
              <span {...content.spanProps2}>
                {content.spanSpace3}
                {content.label2}
                {content.spanSpace4}
              </span>
              {content.divSpace15}
            </div>
            {content.aSpace6}
          </a>
          {content.divSpace16}
          <a {...content.aProps3}>
            {content.aSpace7}
            <canvas {...content.canvasProps3}>
              {content.canvasSpace3}
            </canvas>
            {content.aSpace8}
            <div {...content.divProps6}>
              {content.divSpace17}
              <h3 {...content.h3Props3}>
                {content.h3Space5}
                {content.cardTitle3}
                {content.h3Space6}
              </h3>
              {content.divSpace18}
              <p {...content.pProps4}>
                {content.pSpace7}
                {content.description4}
                {content.pSpace8}
              </p>
              {content.divSpace19}
              <span {...content.spanProps3}>
                {content.spanSpace5}
                {content.label3}
                {content.spanSpace6}
              </span>
              {content.divSpace20}
            </div>
            {content.aSpace9}
          </a>
          {content.divSpace21}
        </div>
        <CrossPlatformSolutions content={content.crossPlatformSolutions} />
      </div>
      {content.sectionSpace2}
    </section>
  )
}
