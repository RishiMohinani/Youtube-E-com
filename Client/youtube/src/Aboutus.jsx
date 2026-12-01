import { Link } from 'react-router-dom';
import { LuPlus } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import DisableScrollRestoration from '../components/DisableScrollRestoration';

const FEATURES = [
  ['Accounts', 'Sign up, log in, reset a forgotten password with an emailed one-time code, and edit your profile.'],
  ['Catalogue', 'Browse services by category, sort by price, and search by name or by budget.'],
  ['Favourites and cart', 'Save services for later and build a cart that is kept on your account.'],
  ['Checkout', 'Pay through Razorpay in test mode. The server prices the order and checks the payment signature.'],
  ['After purchase', 'Watch what you bought, see every order with its receipt, and review the services you own.'],
  ['Themes', 'Switch between light and dark; the choice is saved on your account.'],
];

const FAQ = [
  ['Is this a real store?', 'No. It is a portfolio project. Payments run in Razorpay test mode, so no money changes hands.'],
  ['What do I get when I buy a service?', 'The service unlocks on My purchases, where you can watch its video.'],
  ['How do I test a payment?', 'At checkout, use one of Razorpay’s published test cards. Nothing is charged.'],
  ['Can I delete my account?', 'Send a request through the contact page.'],
];

export default function AboutUs() {
  const { services } = useCart();
  DisableScrollRestoration()

  return (
    <main className="oa-wrap oa-main about">
      <section className="about-intro">
        <h1 className="oa-h1">About this project</h1>
        <p className="oa-lede" style={{ marginTop: 16 }}>
          YouTube E-com Services is a full-stack demo store for creators who want help growing a channel:
          thumbnails, editing, SEO, scripting and more. It shows a complete shopping flow end to end,
          from sign-up to watching what you bought.
        </p>
        <p style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/home" className="btn btn-primary">Browse {services.length || ''} services</Link>
          <Link to="/contactus" className="btn">Get in touch</Link>
        </p>
      </section>

      <section aria-labelledby="features-h">
        <h2 id="features-h" className="oa-h2">What it does</h2>
        <dl className="feature-list">
          {FEATURES.map(([title, text]) => (
            <div key={title}><dt className="oa-h3">{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="stack-h" className="about-split">
        <div>
          <h2 id="stack-h" className="oa-h2">Built with</h2>
          <div className="sheet" style={{ marginTop: 16 }}>
            <div className="row"><span className="k">Front end</span><span>React, Vite, Tailwind</span></div>
            <div className="row"><span className="k">Back end</span><span>Node.js, Express</span></div>
            <div className="row"><span className="k">Database</span><span>MongoDB, Mongoose</span></div>
            <div className="row"><span className="k">Payments</span><span>Razorpay (test mode)</span></div>
            <div className="row"><span className="k">Email</span><span>Nodemailer</span></div>
            <div className="row"><span className="k">Desktop</span><span>Electron</span></div>
          </div>
        </div>
        <figure className="dev">
          <img src="https://res.cloudinary.com/dlhikwznm/image/upload/v1730019097/krunali_ipzrdb.jpg" alt="Krunal Parmar" />
          <figcaption className="l3" style={{ position: 'static' }}>
            <span className="tab-red">Developer</span>
            <span className="strap">Krunal Parmar</span>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="faq-h">
        <h2 id="faq-h" className="oa-h2">Questions</h2>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q} className="oa-panel">
              <summary className="oa-h3">{q}<LuPlus size={20} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
