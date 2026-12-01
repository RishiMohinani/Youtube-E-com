import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';
import AuthLayout from '../components/AuthLayout';
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';

export default function SignIn() {
  const [, setCookie] = useCookies()
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true)
    const { email, password } = event.currentTarget;
    try {
      const { data } = await axios.post(`/login`, { email: email.value.trim(), password: password.value.trim(), remember })
      if (data == 'Invalid credentials') {
        ErrorToast('That email and password do not match an account.', 2500)
        setLoading(false)
        return
      }
      Toast('Signed in', 1200)
      // the real token is an httpOnly cookie; this marker only tells the app a session exists
      setCookie('session', '1', remember ? { path: '/', maxAge: 28 * 24 * 60 * 60, sameSite: 'lax' } : { path: '/', sameSite: 'lax' })
      setTimeout(() => {
        navigate('/home');
        window.location.reload();
      }, 600);
    } catch (error) {
      ErrorToast('Could not reach the server. Try again in a moment.', 2500);
      setLoading(false)
      console.error('An error occurred during login:', error);
    }
  };

  return (
    <AuthLayout title="Sign in" subtitle="Welcome back. Pick up where you left off.">
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
        <label className="field"><span>Email</span><input className="input" type="email" name="email" autoComplete="email" required autoFocus /></label>
        <label className="field"><span>Password</span><input className="input" type="password" name="password" autoComplete="current-password" required /></label>
        <label className="check"><input type="checkbox" checked={remember} onChange={() => setRemember((r) => !r)} />Keep me signed in for 28 days</label>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>{loading && <span className="spin" />}{loading ? 'Signing in' : 'Sign in'}</button>
        <div className="auth-links">
          <Link to="/forgot-password" className="oa-link">Forgot password?</Link>
          <span className="oa-muted">New here? <Link to="/signup" className="oa-link">Create an account</Link></span>
        </div>
      </form>
    </AuthLayout>
  );
}
