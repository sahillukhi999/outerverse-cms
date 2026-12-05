import { Icon } from './icons'

/** Shown under the menu links: a shortcut to the live website. */
export default function NavExtras() {
  return (
    <a className="ov-nav-site" href="/" target="_blank" rel="noreferrer">
      <Icon name="external" size={16} />
      View website
    </a>
  )
}
