import CompactContactForm from './CompactContactForm'
import ContactTeam from './ContactTeam'

export default function FormSection({ content }) {
  return (
    <section className="sec" id="form" aria-labelledby="contact-section-heading" data-tone="sf">
      <div className="wrap">
        <div className="contact-section-intro">
          <h2 id="contact-section-heading">{content.heading}</h2>
          <p className="lead">{content.description}</p>
        </div>
        <div className="contact-grid">
          <CompactContactForm content={content} />
          <aside aria-label="Sales contact">
            <ContactTeam teams={[content.salesEnquiry]} />
          </aside>
        </div>
      </div>
    </section>
  )
}
