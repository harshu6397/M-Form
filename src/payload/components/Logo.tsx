import mformLogo from '@/assets/brand/logo.webp';

// Shown on the admin login screen.
export function Logo() {
  return (
    <div className="mform-login-brand">
      <span className="mform-login-brand__tile">
        <img src={mformLogo.src} width={mformLogo.width} height={mformLogo.height} alt="M-FORM Aluminium Formwork" />
      </span>
      <span className="mform-login-brand__label">Website admin</span>
    </div>
  );
}
