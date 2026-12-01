import { useState } from 'react';
import ConfettiExplosion from 'react-confetti-explosion';
import { LuPlay } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Dialog, Empty, categoryLabel } from '../components/ui';

const isYouTubeEmbed = (url) => /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/[\w-]{11}(\?[\w=&-]*)?$/.test(url || '');

export default function MyPurchases() {
  const { user, isExploding, LengthCart } = useCart();
  const [selected, setSelected] = useState(null);
  const myitems = [...(user[0].myitems || [])].reverse();

  DisableScrollRestoration()

  if (myitems.length === 0) {
    return (
      <main className="oa-wrap oa-main">
        <h1 className="oa-h1" style={{ marginBottom: 24 }}>My purchases</h1>
        <Empty title="Nothing bought yet">Services you buy appear here with their video, ready to watch.</Empty>
      </main>
    );
  }

  return (
    <main className="oa-wrap oa-main">
      {isExploding && <div style={{ position: 'fixed', top: 80, left: '50%', zIndex: 60 }}><ConfettiExplosion force={0.7} duration={3500} particleCount={120} colors={['#E00020', '#FFFFFF', '#0E0E10', '#B9B9C0']} /></div>}
      <div className="oa-head">
        <h1 className="oa-h1">My purchases<span className="count">{myitems.length} owned</span></h1>
      </div>
      <div className="oa-cards">
        {myitems.map(({ _id, img, title, description, content, categorise }) => (
          <article key={_id} className="svc">
            <button type="button" className="svc-media" style={{ border: 0, padding: 0, cursor: 'pointer', width: '100%' }}
              onClick={() => setSelected({ title, content })} aria-label={`Watch ${title}`}>
              <img src={img} alt="" loading="lazy" />
              <span className="tally"><span className="lamp lamp-owned" />{LengthCart.includes(_id) ? 'New' : 'Owned'}</span>
              <span className="play-badge" aria-hidden="true"><LuPlay size={22} fill="currentColor" /></span>
              <span className="l3" aria-hidden="true">
                <span className="tab-red">{categoryLabel(categorise)}</span>
                <span className="strap">{title}</span>
              </span>
            </button>
            <div className="svc-body">
              <p className="svc-desc">{description}</p>
              <div className="svc-meta">
                <span className="chip chip-ok">Paid</span>
                <button type="button" className="btn btn-sm btn-primary" onClick={() => setSelected({ title, content })}><LuPlay size={14} />Watch</button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={!!selected} onClose={() => setSelected(null)} title={selected?.title} wide>
        {isYouTubeEmbed(selected?.content) ? (
          <div style={{ aspectRatio: '16 / 9', background: '#000' }}>
            <iframe width="100%" height="100%" src={selected.content} title={selected.title} style={{ border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
        ) : <p className="oa-muted">No video is attached to this service yet.</p>}
      </Dialog>
    </main>
  );
}
