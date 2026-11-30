import { useId } from 'react'
import { iconPaths } from '../../data/iconPaths'

export default function ContactMenuLink({ content }) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <a {...content.contactLinkProps} className="mg-s contact-menu-link" aria-labelledby={titleId} aria-describedby={descriptionId}>
      <span className="icb sm">
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d={iconPaths.mail} />
        </svg>
      </span>
      <span>
        <b id={titleId}>{content.contactLinkLabel}</b>
        <span className="d" id={descriptionId}>{content.contactLinkDescription}</span>
      </span>
    </a>
  )
}
