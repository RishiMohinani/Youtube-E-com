import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // only reachable after verifying the OTP, which hands over a reset token
  useEffect(() => {
    if (!location.state?.resetToken) navigate('/forgot-password', { replace: true });
  }, [location.state, navigate]);

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (password.length < 8) return ErrorToast("Password must be at least 8 characters.", 2500)
    if (password !== confirmPassword) return ErrorToast("The two passwords do not match.", 2500)
    setBusy(true);
    try {
      const res = await axios.patch('/reset-password', { resetToken: location.state?.resetToken, password });
      if (res.data == 'password_reset') {
        navigate('/login');
        Toast('Password changed. Sign in with the new one.', 2500)
      } else {
        ErrorToast('This reset has expired. Request a new code.', 2500)
      }
    } catch (error) {
      ErrorToast('Could not reset the password. Try again later.', 2500)
      console.error('An error occurred:', error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="New password" subtitle="Choose a password with at least 8 characters. This signs you out on every other device.">
      <form onSubmit={handlePasswordReset} style={{ display: 'grid', gap: 16 }}>
        <label className="field"><span>New password</span><input className="input" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required autoFocus /></label>
        <label className="field"><span>Confirm password</span><input className="input" type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required /></label>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={busy}>{busy && <span className="spin" />}Save password</button>
      </form>
    </AuthLayout>
  );
}
