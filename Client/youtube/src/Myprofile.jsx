import { useState, useEffect } from 'react';
import axios from 'axios';
import { LuPencil } from 'react-icons/lu';
import { useCart } from './context/CartContext';
import { avatarFallback } from '../components/ui';
import DisableScrollRestoration from '../components/DisableScrollRestoration';
import { Toast } from '../components/SuccessToast';
import { ErrorToast } from '../components/ErrorToast';

const AVATARS = {
  Male: [
    'https://i.pinimg.com/736x/10/11/ef/1011efaaf04baa3b05f1cfb08bd8a9ce.jpg',
    'https://i.pinimg.com/originals/be/2d/30/be2d307e7f0004d3b014ee1120756a93.png',
    'https://img.freepik.com/premium-vector/mens-activities-vector-illustration-displayversatile-men-vector-graphics-compilation_481747-44530.jpg',
    'https://th.bing.com/th/id/OIP.OIsYvJFi5XMH1IOajDEv9gHaHa?w=800&h=800&rs=1&pid=ImgDetMain',
    'https://th.bing.com/th/id/OIP.d0X_Gs2lmWSuv4MdtT6JkAHaHa?rs=1&pid=ImgDetMain',
    'https://pbs.twimg.com/profile_images/1481020650487570434/Ma90VOhT_400x400.png',
  ],
  Female: [
    'https://i.pinimg.com/736x/eb/03/88/eb038855a7042127763c113b35c5b2ca.jpg',
    'https://m.media-amazon.com/images/I/512ktT+5KRL._SY600_.jpg',
    'https://i.pinimg.com/originals/7f/79/6d/7f796d57218d9cd81a92d9e6e8e51ce4.png',
    'https://static.vecteezy.com/system/resources/previews/024/183/500/original/female-avatar-brunette-woman-portrait-illustration-of-a-female-character-in-a-modern-color-style-vector.jpg',
    'https://th.bing.com/th/id/OIP.zj_tNglgTv4H2-WyWVu5BAHaH_?w=1779&h=1920&rs=1&pid=ImgDetMain',
    'https://padletuploads.blob.core.windows.net/prod/52876518/Ou6JMSDD6PHJei824RNhpg/1037fe1cd58ca4e4dae4c3e6de4f63bc.png',
    'https://www.educake.co.uk/wp-content/uploads/2022/03/sarah-strange.png',
  ],
};

export default function Profile() {
  const { user, setUser } = useCart();
  const u = user[0];
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState({});

  DisableScrollRestoration()
  const reset = () => setDraft({ profilePic: u.profilePic, firstName: u.firstName, lastName: u.lastName, gender: u.gender, number: u.number });
  useEffect(reset, [user]);

  const change = (e) => setDraft((d) => ({ ...d, [e.target.name]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    if (draft.number && !/^\d{10}$/.test(String(draft.number))) return ErrorToast('Phone number must be 10 digits', 2000);
    setSaving(true);
    try {
      await axios.patch("/updatedetails", draft);
      setUser([{ ...u, ...draft }]);
      setIsEditing(false);
      Toast('Profile saved', 1200);
    } catch (error) {
      console.error("Failed to update details:", error);
      ErrorToast('Could not save your profile. Try again.', 2000);
    } finally {
      setSaving(false);
    }
  };

  const avatars = AVATARS[draft.gender] || [];

  return (
    <main className="oa-wrap oa-main">
      <div className="oa-head"><h1 className="oa-h1">Profile</h1></div>
      <div className="oa-grid">
        <section className="profile-card on-dark" aria-label="Account summary">
          <img src={isEditing ? draft.profilePic : u.profilePic} alt="" className="profile-pic" onError={avatarFallback} />
          <span className="l3" style={{ position: 'static', marginTop: 20 }}>
            <span className="tab-red">Creator</span>
            <span className="strap">{u.firstName} {u.lastName}</span>
          </span>
          <div className="sheet" style={{ marginTop: 24 }}>
            <div className="row"><span className="k">Member since</span><span>{new Date(u.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span></div>
            <div className="row"><span className="k">Services owned</span><span>{u.myitems?.length || 0}</span></div>
            <div className="row"><span className="k">Orders</span><span>{u.orderhistory?.length || 0}</span></div>
          </div>
        </section>

        <form className="profile-form oa-panel" onSubmit={save}>
          <div className="oa-head" style={{ marginBottom: 8 }}>
            <h2 className="oa-h2">Details</h2>
            {!isEditing && <button type="button" className="btn btn-sm" onClick={() => setIsEditing(true)}><LuPencil size={14} />Edit</button>}
          </div>

          {isEditing ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="two-col">
                <label className="field"><span>First name</span><input className="input" name="firstName" value={draft.firstName || ''} onChange={change} required /></label>
                <label className="field"><span>Last name</span><input className="input" name="lastName" value={draft.lastName || ''} onChange={change} required /></label>
              </div>
              <div className="two-col">
                <label className="field"><span>Phone</span><input className="input tnum" name="number" inputMode="numeric" value={draft.number || ''} onChange={change} /></label>
                <label className="field"><span>Gender</span>
                  <select className="select" name="gender" value={draft.gender || ''} onChange={change}>
                    <option value="Male">Male</option><option value="Female">Female</option>
                  </select>
                </label>
              </div>
              <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="oa-label" style={{ marginBottom: 8 }}>Avatar</legend>
                <div className="avatar-grid">
                  {avatars.map((src, i) => (
                    <label key={src} className="avatar-opt">
                      <input type="radio" name="profilePic" value={src} checked={draft.profilePic === src} onChange={change} aria-label={`Avatar ${i + 1}`} />
                      <img src={src} alt="" onError={avatarFallback} />
                    </label>
                  ))}
                </div>
              </fieldset>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="btn" onClick={() => { reset(); setIsEditing(false); }}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving && <span className="spin" />}Save changes</button>
              </div>
            </div>
          ) : (
            <dl className="sheet">
              <div className="row"><dt className="k">Name</dt><dd>{u.firstName} {u.lastName}</dd></div>
              <div className="row"><dt className="k">Email</dt><dd>{u.email}</dd></div>
              <div className="row"><dt className="k">Phone</dt><dd>{u.number || 'Not set'}</dd></div>
              <div className="row"><dt className="k">Gender</dt><dd>{u.gender || 'Not set'}</dd></div>
              <div className="row"><dt className="k">Account ID</dt><dd style={{ fontSize: 14 }}>{u._id}</dd></div>
            </dl>
          )}
        </form>
      </div>
    </main>
  );
}
