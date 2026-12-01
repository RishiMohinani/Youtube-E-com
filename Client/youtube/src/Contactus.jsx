import { useState } from 'react';
import axios from 'axios';
import { useCart } from './context/CartContext';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Toast } from '../components/SuccessToast';
import { ErrorToast } from '../components/ErrorToast';

export default function ContactUs() {
  const { user } = useCart()
  const u = user[0]
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  DisableScrollRestoration()

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const { phone, Subject, Message } = form
    if (!/^\d{10}$/.test(phone.value)) return ErrorToast('Phone number must be 10 digits', 3000)
    setSending(true)
    try {
      await axios.post("/usersdetails", {
        Name: `${u.firstName} ${u.lastName}`,
        Phone: phone.value,
        Email: u.email,
        Subject: Subject.value,
        Message: Message.value,
      })
      Toast("Message sent", 1500)
      form.reset()
      setSent(true)
    } catch (error) {
      ErrorToast('Could not send your message. Try again.', 2500)
      console.log(error);
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="oa-wrap oa-main">
      <div className="oa-grid">
        <section className="contact-intro">
          <h1 className="oa-h1">Contact</h1>
          <p className="oa-lede" style={{ marginTop: 16 }}>
            Questions about a service, an order or this project? Send a message and it is saved with your account details.
          </p>
          <div className="sheet" style={{ marginTop: 24 }}>
            <div className="row"><span className="k">Sending as</span><span>{u.firstName} {u.lastName}</span></div>
            <div className="row"><span className="k">Reply to</span><span>{u.email}</span></div>
          </div>
        </section>

        <form className="contact-form oa-panel" onSubmit={handleSubmit}>
          {sent && <p className="chip chip-ok" role="status">Sent. You can send another message below.</p>}
          <label className="field"><span>Phone</span>
            <input className="input tnum" name="phone" inputMode="numeric" defaultValue={u.number || ''} placeholder="10-digit number" required />
          </label>
          <label className="field"><span>Subject</span>
            <input className="input" name="Subject" placeholder="What is this about?" required />
          </label>
          <label className="field"><span>Message</span>
            <textarea className="textarea" name="Message" rows="6" placeholder="Write your message" required />
          </label>
          <button className="btn btn-primary btn-lg" type="submit" disabled={sending}>{sending && <span className="spin" />}Send message</button>
        </form>
      </div>
    </main>
  );
}
