export default function AnnouncementSection({ content }) {
  return (
    <section className="home-announcement" aria-labelledby={`${content.id}-label`} id={content.id}>
      <div className="wrap">
        <a className="home-announcement__link" href={content.href}>
          <span className="home-announcement__label" id={`${content.id}-label`}>{content.label}</span>
          <span className="home-announcement__text">{content.title}</span>
          <svg className="home-announcement__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}
