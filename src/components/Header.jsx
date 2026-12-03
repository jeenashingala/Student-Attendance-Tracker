import { ArrowLeft } from 'lucide-react';
import './Header.css';

export default function Header({
  title,
  subtitle,
  onBack,
  rightAction,
}) {
  return (
    <header className="app-header header-light">
      <div className="header-left">
        {onBack ? (
          <button
            type="button"
            className="header-back-btn"
            onClick={onBack}
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
        ) : (
          <div className="header-spacer" />
        )}
      </div>

      <div className="header-center">
        <img
          src="/attendance-mark.svg"
          alt=""
          aria-hidden="true"
          className="header-brand-icon"
        />
        <div className="header-title-stack">
          <span className="header-brand-name">CLASSTRACK</span>
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="header-right">
        {rightAction ? rightAction : <div className="header-spacer" />}
      </div>
    </header>
  );
}