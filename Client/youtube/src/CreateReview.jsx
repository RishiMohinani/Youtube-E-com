import { useState } from 'react';
import axios from 'axios';
import { LuStar } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import { Toast } from '../components/SuccessToast';
import { ErrorToast } from '../components/ErrorToast';

export default function WriteReviewPage({ id }) {
  const { user, setOpen, setAdd } = useCart()
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(0)
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return ErrorToast('Pick a star rating first', 2000)
    setBusy(true)
    try {
      await axios.post("/review", { reviewData: { id, review, rating } })
      setOpen(false)
      Toast('Review posted', 1200)
      setAdd(p => p + 1)
    } catch (error) {
      const s = error.response?.status
      if (s === 409) ErrorToast('You have already reviewed this service.', 2500)
      else if (s === 403) ErrorToast('Only buyers of this service can review it.', 2500)
      else if (s !== 429) ErrorToast('Could not post your review. Try again.', 2000)
    } finally {
      setBusy(false)
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
      <p className="oa-muted">Posting as <b style={{ color: 'var(--ink)' }}>{user[0].firstName} {user[0].lastName}</b></p>
      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="oa-label" style={{ marginBottom: 6 }}>Rating</legend>
        <div className="star-input">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= rating ? 'on' : ''}>
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} star${n > 1 ? 's' : ''}`} />
              <LuStar size={30} fill={n <= rating ? 'currentColor' : 'none'} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span>Your review</span>
        <textarea className="textarea" value={review} onChange={(e) => setReview(e.target.value)} required maxLength={1000}
          placeholder="What did this service help your channel with?" />
      </label>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button type="button" className="btn" onClick={() => setOpen(false)}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy && <span className="spin" />}Post review</button>
      </div>
    </form>
  );
}
