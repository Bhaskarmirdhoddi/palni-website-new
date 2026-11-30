import { iconPaths } from '../../data/iconPaths'

const paths = {
  right: iconPaths.arrowRight,
  left: iconPaths.arrowLeft,
  down: iconPaths.arrowDown,
  'up-right': iconPaths.arrowUpRight,
}

export default function InlineArrow({ direction = 'right' }) {
  return (
    <svg className={`ic inline-arrow inline-arrow--${direction}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[direction]} />
    </svg>
  )
}
