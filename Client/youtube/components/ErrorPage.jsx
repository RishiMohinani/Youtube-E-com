import { Link } from 'react-router-dom';
import { Logo } from './ui';

export default function ErrorPage() {
  return (
    <main className="auth" style={{ gridTemplateColumns: '1fr' }}>
      <section className="auth-stage" style={{ justifyContent: 'center', gap: 28 }}>
        <Link to="/home" aria-label="YouTube E-com Services home"><Logo /></Link>
        <h1 className="l3 l3-lg l3-enter" style={{ position: 'static' }}>
          <span className="tab-red">404</span>
          <span className="strap">Off the air</span>
        </h1>
        <p>This page does not exist, or it has moved. The catalogue is still broadcasting.</p>
        <div><Link to="/home" className="btn btn-primary btn-lg">Back to services</Link></div>
      </section>
    </main>
  );
}
