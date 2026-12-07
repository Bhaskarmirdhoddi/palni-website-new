import FeatureCard from '../composed/FeatureCard'
import { iconPaths } from '../../data/iconPaths'

function CareersSectionHeading({ id, content }) {
  return (
    <div className="sec-head">
      <div className="t">
        <p><span className="chip">{content.eyebrow}</span></p>
        <h2 id={id}>{content.heading}</h2>
      </div>
      <p className="lead">{content.description}</p>
    </div>
  )
}

function CareersCardIcon({ path }) {
  return (
    <span className="icb" aria-hidden="true">
      <svg className="ic" viewBox="0 0 24 24" focusable="false"><path d={path} /></svg>
    </span>
  )
}

export function CareersCommunityGallery({ content }) {
  return (
    <section className="sec" id="community" data-tone="night" aria-labelledby="h-community">
      <div className="wrap">
        <div className="careers-section-heading">
          <h2 id="h-community">{content.heading}</h2>
          <p className="lead">{content.description}</p>
        </div>
        <div className="photo has-img careers-community-gallery">
          <img className="ph-img" {...content.imageProps} loading="lazy" decoding="async" />
          <div className="ph-scrim" aria-hidden="true" />
          <div className="ph-body">
            <h3>{content.galleryHeading}</h3>
            <div className="btns">
              <a className="btn btn-primary" href={content.teamUrl}>{content.teamLabel}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CareersCommunityVoices({ content }) {
  return (
    <section className="sec" id="testimonials" data-tone="night" aria-labelledby="h-testimonials">
      <div className="wrap careers-community-columns">
        <div className="careers-community-column">
          <h2 id="h-testimonials">{content.heading}</h2>
          <figure className="careers-community-quote">
            <blockquote><p>{content.quote}</p></blockquote>
            <figcaption>{content.attribution}</figcaption>
          </figure>
          <div className="quad careers-community-stack">
            {content.communityCards.map(({ heading, description, link }) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <p>{description}</p>
                {link && <a className="link" href={link.href}>{link.label}</a>}
              </div>
            ))}
          </div>
        </div>
        <div className="careers-community-column">
          <h2>{content.valuesHeading}</h2>
          <div className="quad careers-community-stack careers-values-stack">
            {content.values.map(item => <FeatureCard key={item.key} content={item.content} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CareersRecognitionSection({ content }) {
  return (
    <section className="sec careers-recognition" id="recognition" data-tone="night" aria-labelledby="h-recognition">
      <div className="wrap careers-recognition-layout">
        <div className="careers-recognition-intro">
          <h2 id="h-recognition">{content.heading}</h2>
          <p className="lead">{content.description}</p>
        </div>
        <ul className="careers-recognition-list" role="list">
          {content.items.map(({ heading, description, logo, icon, organization, year, source }) => (
            <li className="careers-recognition-row" key={heading}>
              <div className="careers-recognition-badge">
                {logo ? <img {...logo} loading="lazy" decoding="async" /> : <CareersCardIcon path={icon} />}
              </div>
              <div className="careers-recognition-details">
                <h3>{heading}</h3>
                {organization && <p><strong>{organization}{year && ` · ${year}`}</strong></p>}
                <p>{description}</p>
              </div>
              <a
                className="careers-recognition-link"
                href={source.href}
                aria-label={`${source.label} for ${heading}`}
                target={source.newTab ? '_blank' : undefined}
                rel={source.newTab ? 'noopener noreferrer' : undefined}
              >
                {source.label}
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={iconPaths.arrowRight} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CareersSocialSection({ content }) {
  return (
    <section className="sec" id="stay-connected" data-tone="brand" aria-labelledby="h-stay-connected">
      <div className="wrap">
        <CareersSectionHeading id="h-stay-connected" content={content} />
        <div className="tiles two">
          {content.channels.map(({ name, description, icon, href, label }) => (
            <div className="tile" key={name}>
              <CareersCardIcon path={icon} />
              <h3>{name}</h3>
              <p>{description}</p>
              <div className="btns">
                <a className="btn btn-ghost btn-sm" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
