import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LuStar, LuX } from 'react-icons/lu';

// YouTube-style play mark (binding brand asset, drawn as vector).
export function Logo({ withWord = true }) {
  return (
    <span className="oa-logo">
      <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true">
        <rect width="34" height="24" rx="7" fill="#E00020" />
        <path d="M13.5 7v10l9-5z" fill="#fff" />
      </svg>
      {withWord && <span className="word">YouTube E-com Services</span>}
    </span>
  );
}

// Neutral silhouette for avatars whose remote image is gone or blocked by the browser.
const AVATAR_FALLBACK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#34343A"/><circle cx="20" cy="15" r="7" fill="#9A9AA3"/><path d="M6 38c1.5-8 7-12 14-12s12.5 4 14 12z" fill="#9A9AA3"/></svg>');
export const avatarFallback = (e) => { if (e.currentTarget.src !== AVATAR_FALLBACK) e.currentTarget.src = AVATAR_FALLBACK; };

export const CATEGORIES = [
  ['designing', 'Designing'],
  ['production', 'Production'],
  ['editing', 'Editing'],
  ['SEO', 'SEO'],
  ['scripting', 'Scripting'],
  ['analytics', 'Analytics'],
  ['promotions', 'Promotions'],
  ['manager', 'Channel management'],
  ['digital marketing', 'Digital marketing'],
];
export const categoryLabel = (value) => CATEGORIES.find(([v]) => v === value)?.[1] || value || 'Service';

export const rupees = (n) => `₹${Math.floor(Number(n) || 0).toLocaleString('en-IN')}`;

// Stored price is the list price; every listing is shown at 50% off.
export function Price({ price, large = false }) {
  return (
    <span className={`price${large ? ' price-lg' : ''}`}>
      {rupees(price / 2)}<s>{rupees(price)}</s>
    </span>
  );
}

export function Stars({ value = 0, size = 16 }) {
  const v = Math.round(Number(value) || 0);
  return (
    <span className="stars" role="img" aria-label={`${v} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <LuStar key={i} size={size} className={i <= v ? '' : 'off'} fill={i <= v ? 'currentColor' : 'none'} />
      ))}
    </span>
  );
}

export function Empty({ title, children, action = { to: '/home', label: 'Browse services' } }) {
  return (
    <div className="oa-panel oa-empty">
      <h2 className="oa-h2">{title}</h2>
      {children && <p className="oa-lede">{children}</p>}
      {action && <Link to={action.to} className="btn btn-primary">{action.label}</Link>}
    </div>
  );
}

// Native <dialog>: focus trapping and Escape come from the browser.
export function Dialog({ open, onClose, title, wide = false, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`oa-dialog${wide ? ' wide' : ''}`} onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <>
          <header>
            <h2 className="oa-h3">{title}</h2>
            <button type="button" className="btn btn-icon btn-sm" onClick={onClose} aria-label="Close"><LuX size={18} /></button>
          </header>
          <div className="body">{children}</div>
        </>
      )}
    </dialog>
  );
}

export function CardSkeletons({ count = 8 }) {
  return (
    <div className="oa-cards" aria-busy="true" aria-label="Loading services">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="oa-panel" style={{ overflow: 'hidden' }}>
          <div className="skel" style={{ aspectRatio: '16 / 9', borderRadius: 0 }} />
          <div style={{ padding: 16, display: 'grid', gap: 10 }}>
            <div className="skel" style={{ height: 14, width: '90%' }} />
            <div className="skel" style={{ height: 14, width: '60%' }} />
            <div className="skel" style={{ height: 32, width: '40%', marginTop: 8 }} />
          </div>
        </div>
      ))}
    </div>
  );
}
