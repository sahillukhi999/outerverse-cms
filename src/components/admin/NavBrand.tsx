import Link from 'next/link'

/** Brand block at the top of the sidebar. */
export default function NavBrand() {
  return (
    <Link className="ov-nav-brand" href="/admin">
      <img src="/logo-mark.png" alt="" />
      <span>
        <b>OuterVerse</b>
        <small>Content studio</small>
      </span>
    </Link>
  )
}
