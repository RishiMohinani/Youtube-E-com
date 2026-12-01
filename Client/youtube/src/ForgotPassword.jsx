import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await axios.post('/send-otp', { email });
      if (res.data === 'otp_sent') {
        Toast('If an account uses that email, a code is on its way.', 3000)
        setOtpSent(true);
      }
    } catch (error) {
      ErrorToast('Could not send the code. Try again later.', 2000)
      console.error('An error occurred:', error);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await axios.post('/verify-otp', { email, otp: otp.trim() });
      if (data?.resetToken) {
        navigate(`/reset-password/${encodeURIComponent(email)}`, { state: { resetToken: data.resetToken } });
      } else {
        ErrorToast('That code is wrong, expired or used up. Request a new one.', 2500)
      }
    } catch (error) {
      ErrorToast('Could not check the code. Try again later.', 2000)
      console.error('An error occurred:', error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Reset password" subtitle={otpSent ? `If ${email} has an account, we emailed it a 6-digit code. It expires in 10 minutes and allows 5 tries.` : 'We will email you a one-time code.'}>
      <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} style={{ display: 'grid', gap: 16 }}>
        <label className="field"><span>Email</span>
          <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={otpSent} required autoFocus />
        </label>
        {otpSent && (
          <label className="field"><span>Code</span>
            <input className="input tnum" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} required autoFocus />
          </label>
        )}
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy && <span className="spin" />}{otpSent ? 'Verify code' : 'Send code'}</button>
        <div className="auth-links">
          <Link to="/login" className="oa-link">Back to sign in</Link>
          {otpSent && <button type="button" className="oa-link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }} onClick={() => { setOtpSent(false); setOtp('') }}>Use a different email</button>}
        </div>
      </form>
    </AuthLayout>
  );
}
