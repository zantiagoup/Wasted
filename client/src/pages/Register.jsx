import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { api, saveSession } from '../api.js';

// Creates the account. Nothing works without a city: every rule and every drop-off point depends on it.
export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('gdl');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  // Set up has no bottom navigation: you are not inside the app yet.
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
      const data = await api('/auth/register', 'POST', { name: name, email: email, password: password, city: city });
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

              <div className="col-12 col-md-6">
                <div className="w-tile">
                  <div className="w-tile__head"><Icon name="user" large /><h2>Your account</h2></div>
                  <label className="w-sr" htmlFor="name">Name</label>
                  <input className="w-input" id="name" placeholder="Name" autoComplete="name" required
                    value={name} onChange={function (e) { setName(e.target.value); }} />
                  <label className="w-sr" htmlFor="email">Email</label>
                  <input className="w-input" id="email" type="email" placeholder="Email" autoComplete="email" required
                    value={email} onChange={function (e) { setEmail(e.target.value); }} />
                  <label className="w-sr" htmlFor="password">Password</label>
                  <input className="w-input" id="password" type="password" placeholder="Password, 8 characters or more"
                    autoComplete="new-password" minLength="8" required
                    value={password} onChange={function (e) { setPassword(e.target.value); }} />
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="w-tile">
                  <div className="w-tile__head"><Icon name="pin" large /><h2>Your city</h2></div>
                  <label className="w-sr" htmlFor="city">Your city</label>
                  <select className="w-select" id="city" value={city} onChange={function (e) { setCity(e.target.value); }}>
                    <option value="gdl">Guadalajara</option>
                    <option value="zap">Zapopan</option>
                    <option value="" disabled>More cities soon</option>
                  </select>
                </div>
              </div>

              <div className="col-12">
                <div className="w-note"><Icon name="info" /><p>We never keep your pictures. We look at them and let them go.</p></div>
              </div>

              <div className="col-12">
                <button className="w-btn w-btn--block" type="submit" disabled={sending}>Start <Icon name="arrow" /></button>
                {error && <p className="w-error" role="alert">{error}</p>}
                <p style={{ marginTop: 16 }}>Already have an account? <Link to="/login">Log in</Link></p>
              </div>

            </form>
          </main>

        </div>
      </div>
    </>
  );
}
