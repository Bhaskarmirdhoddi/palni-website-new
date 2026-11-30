import { Fragment } from 'react'
import useReadingNavigation from './useReadingNavigation'

export function PolicyHero({ content: { title } }) {
  return (
    <section className="hero sub policy-hero" data-tone="brand" aria-labelledby="policy-title">
      <canvas className="field" data-field="confluence" data-colors="sf,sn,db" data-density="0.45" aria-hidden="true" />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 id="policy-title">{title}</h1>
      </div>
    </section>
  )
}

function PolicyBlock({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (block.items) {
    return <ul>{block.items.map(text => <li key={text}>{text}</li>)}</ul>
  }
  return (
    <p>
      {block.parts.map((part, index) => (
        <Fragment key={index}>
          {typeof part === 'string' ? part : part.break ? <br /> : <a href={part.href}>{part.text}</a>}
        </Fragment>
      ))}
    </p>
  )
}

export function PolicyContent({ content: { introduction, topics } }) {
  const navRef = useReadingNavigation(topics)

  return (
    <section className="sec tight" aria-labelledby="policy-title">
      <div className="wrap policy-grid">
        <nav ref={navRef} className="policy-nav" aria-label="On this page">
          <h2 className="h4d">On this page</h2>
          <ul>
            {topics.map(topic => <li key={topic.id}><a href={`#${topic.id}`}>{topic.title}</a></li>)}
          </ul>
        </nav>
        <div className="policy-copy">
          <div className="policy-intro">
            {introduction.map((block, index) => <PolicyBlock key={index} block={block} />)}
          </div>
          {topics.map(({ id, title, blocks }) => (
            <section className="policy-topic" key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{title}</h2>
              {blocks.map((block, index) => <PolicyBlock key={index} block={block} />)}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
