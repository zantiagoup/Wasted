import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { api, saveSession } from '../api.js';

// Log in screen. Sends the email and password to POST /api/auth/login, keeps the token
// the server returns and opens Scan. If the server says no, its message shows under the button.
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // True while waiting for the server, so the button cannot be pressed twice.
  const [sending, setSending] = useState(false);

  // This screen has no bottom navigation, so the body loses the space reserved for it.
  useEffect(function () {
    document.body.className = 'w-bare';
    return function () {
      document.body.className = '';
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      const data = await api('/auth/login', 'POST', { email: email, password: password });
      saveSession(data.token, data.user);
      navigate('/scan');
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  return (
    <>
      <a className="w-skip" href="#main">Skip to content</a>

      <div className="container">
        <div className="row g-3 g-lg-4 align-items-stretch w-setup">

          <div className="col-12 col-lg-5">
            <div className="w-hero">
              <img className="w-hero__logo" src="/Wasted_Logo_Inverse.svg" alt="Wasted" />
              <h1 className="w-hero__slogan">throw it right</h1>
            </div>
          </div>

          <main className="col-12 col-lg-7" id="main">
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-12">
                <div className="w-tile">
                  <div className="w-tile__head"><Icon name="user" large /><h2>Log in</h2></div>
                  <label className="w-sr" htmlFor="email">Email</label>
                  <input className="w-input" id="email" type="email" placeholder="Email" autoComplete="email" required
                    value={email} onChange={function (e) { setEmail(e.target.value); }} />
                  <label className="w-sr" htmlFor="password">Password</label>
                  <input className="w-input" id="password" type="password" placeholder="Password" autoComplete="current-password" required
                    value={password} onChange={function (e) { setPassword(e.target.value); }} />
                </div>
              </div>

              <div className="col-12">
                <button className="w-btn w-btn--block" type="submit" disabled={sending}>Log in <Icon name="arrow" /></button>
                {error && <p className="w-error" role="alert">{error}</p>}
                <p style={{ marginTop: 16 }}>New here? <Link to="/register">Create an account</Link></p>
              </div>
            </form>
          </main>

        </div>
      </div>
    </>
  );
}
