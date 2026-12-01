import { useState } from 'react';
import { Stars, avatarFallback } from '../components/ui';

const PER_PAGE = 4;

export default function ReviewPage({ data }) {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(data.length / PER_PAGE);
  const shown = [...data].reverse().slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <section className="reviews" aria-labelledby="reviews-h">
      <div className="oa-head">
        <h2 id="reviews-h" className="oa-h2">Reviews<span className="count">{data.length}</span></h2>
      </div>
      {data.length === 0 ? (
        <p className="oa-muted">No reviews yet. Buyers can review a service from its page after purchase.</p>
      ) : (
        <>
          <ul className="review-list">
            {shown.map(({ _id, createdAt, profilePic, name, rating, review }, i) => (
              <li key={_id || i} className="oa-panel review">
                <img src={profilePic} alt="" className="oa-avatar" onError={avatarFallback} />
                <div>
                  <div className="review-top">
                    <b>{name}</b>
                    <Stars value={rating} size={14} />
                    <time className="oa-muted tnum" dateTime={new Date(createdAt).toISOString()}>{new Date(createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
                  </div>
                  <p>{review}</p>
                </div>
              </li>
            ))}
          </ul>
          {pages > 1 && (
            <nav className="pager" aria-label="Review pages" style={{ marginTop: 16 }}>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} type="button" aria-current={page === i + 1} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
            </nav>
          )}
        </>
      )}
    </section>
  );
}
