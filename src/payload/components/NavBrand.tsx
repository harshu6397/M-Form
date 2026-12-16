import mformLogo from '@/assets/brand/logo.webp';

// M-FORM logo at the top of the admin sidebar.
export function NavBrand() {
  return (
    <div className="mform-nav-brand">
      <a href="/admin" className="mform-nav-brand__tile" aria-label="Admin home">
        <img src={mformLogo.src} width={mformLogo.width} height={mformLogo.height} alt="M-FORM" />
      </a>
      <a href="/" target="_blank" rel="noreferrer" className="mform-nav-brand__site">
        View website ↗
      </a>
    </div>
  );
}
