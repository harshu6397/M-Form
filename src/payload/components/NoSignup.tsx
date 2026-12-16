import { Logo } from './Logo';

// Replaces Payload's "Create first user" screen: there is no public sign-up.
// Admin accounts are created by a super admin, or with `pnpm admin:create`.
export function NoSignup() {
  return (
    <div className="mform-nosignup">
      <Logo />
      <h1 className="mform-nosignup__title">Admin access</h1>
      <p className="mform-nosignup__text">
        Admin accounts are created by a super admin. If you work at M-FORM and need access, ask your website administrator to add you.
      </p>
      <a href="https://mformindia.org" className="mform-nosignup__link">← Back to mformindia.org</a>
    </div>
  );
}
