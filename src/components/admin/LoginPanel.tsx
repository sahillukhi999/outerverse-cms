/** Brand panel on the left of the login screen. */
export default function LoginPanel() {
  return (
    <div className="ov-login-panel" aria-hidden="true">
      <div className="ov-login-panel__top">
        <img src="/logo-mark.png" alt="" />
        <span>OuterVerse</span>
      </div>
      <div className="ov-login-panel__body">
        <p className="ov-login-panel__kicker">Content studio</p>
        <h2>Manage every page of your website in one place.</h2>
        <ul>
          <li>Build pages from ready-made sections</li>
          <li>Update projects, products and your team</li>
          <li>Publish changes in seconds</li>
        </ul>
      </div>
      <p className="ov-login-panel__foot">outerversetech.com</p>
    </div>
  )
}
