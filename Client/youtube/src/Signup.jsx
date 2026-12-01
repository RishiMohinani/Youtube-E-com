import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { ErrorToast } from '../components/ErrorToast';
import { Toast } from '../components/SuccessToast';

export default function SignUp() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault();
    const { firstName, lastName, email, number, password, confirm, gender } = event.currentTarget
    if (!/^\d{10}$/.test(number.value.trim())) return ErrorToast('Enter a 10-digit phone number.', 2500)
    if (password.value.trim().length < 8) return ErrorToast('Password must be at least 8 characters.', 2500)
    if (password.value !== confirm.value) return ErrorToast('The two passwords do not match.', 2500)

    setLoading(true)
    const data = { firstName: firstName.value.trim(), lastName: lastName.value.trim(), number: number.value.trim(), email: email.value.trim(), gender: gender.value, password: password.value.trim() }
    axios.post('/signup', data).then((res) => {
      if (res.data == 'user_already_exist') {
        setLoading(false)
        ErrorToast('An account with that email already exists.', 2500)
        return;
      }
      navigate('/login')
      Toast('Account created. Sign in to continue.', 2500)
    }).catch((error) => {
      setLoading(false)
      if (error.response?.status === 400) ErrorToast('Check your details: names up to 50 characters, a valid email and a 10-digit phone.', 3500)
      else if (error.response?.status !== 429) ErrorToast('Signup failed. Please try again later.', 2500)
      console.error('Signup failed:', error)
    })
  };

  return (
    <AuthLayout title="Create account" subtitle="It takes a minute. You can change these details later.">
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
        <div className="two">
          <label className="field"><span>First name</span><input className="input" name="firstName" autoComplete="given-name" required autoFocus /></label>
          <label className="field"><span>Last name</span><input className="input" name="lastName" autoComplete="family-name" required /></label>
        </div>
        <label className="field"><span>Email</span><input className="input" type="email" name="email" autoComplete="email" required /></label>
        <div className="two">
          <label className="field"><span>Phone</span><input className="input tnum" name="number" inputMode="numeric" autoComplete="tel-national" placeholder="10 digits" required /></label>
          <label className="field"><span>Gender</span>
            <select className="select" name="gender" defaultValue="" required>
              <option value="" disabled>Choose</option><option value="Male">Male</option><option value="Female">Female</option>
            </select>
          </label>
        </div>
        <div className="two">
          <label className="field"><span>Password</span><input className="input" type="password" name="password" autoComplete="new-password" minLength={8} required /></label>
          <label className="field"><span>Confirm</span><input className="input" type="password" name="confirm" autoComplete="new-password" required /></label>
        </div>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>{loading && <span className="spin" />}{loading ? 'Creating account' : 'Create account'}</button>
        <div className="auth-links"><span className="oa-muted">Already have an account? <Link to="/login" className="oa-link">Sign in</Link></span></div>
      </form>
    </AuthLayout>
  );
}
