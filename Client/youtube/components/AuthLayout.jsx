import { Link } from 'react-router-dom';
import { Logo } from './ui';

// Split "studio" layout for the signed-out pages: a monitor on the left, the form on the right.
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth">
      <section className="auth-stage">
        <Link to="/login" aria-label="YouTube E-com Services"><Logo /></Link>
        <div className="frame" aria-hidden="true">
          <span className="l3 l3-lg l3-enter">
            <span className="tab-red">On air</span>
            <span className="strap">Grow your channel</span>
          </span>
        </div>
        <p>Thumbnails, editing, SEO and scripting services for YouTube creators. A demo store; payments run in test mode.</p>
      </section>
      <section className="auth-form">
        <div className="inner">
          <div>
            <h1 className="oa-h1">{title}</h1>
            {subtitle && <p className="oa-muted" style={{ marginTop: 8 }}>{subtitle}</p>}
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
