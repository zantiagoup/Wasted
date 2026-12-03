import { useEffect, useState } from 'react';
import AppLayout from '../components/AppLayout.jsx';
import Icon from '../components/Icon.jsx';
import { api, getUser, saveSession, logout } from '../api.js';

/*
  kg of CO2e avoided per item = EPA WARM v16 (Dec 2023) "recycling minus landfilling"
  factor, in metric tons per short ton, times the weight of one typical item.
  The factors are US averages, so for Guadalajara they are an estimate.
    PET         1.056 x 9.25 g bottle
    Aluminium   9.148 x 12.99 g can
    Glass       0.296 x 253 g bottle or jar
    Cardboard   3.317 x 340 g small box
    Paper       3.998 x 4.99 g A4 sheet
    Organic     0.654 (composting) x 100 g
    Electronics 0.924 x 1 kg small device
  Hazardous and Unknown count as a scan but add no CO2.  https://www.epa.gov/warm
*/
const KG_PER_ITEM = {
  PET: 0.0108,
  Aluminium: 0.131,
  Glass: 0.083,
  Cardboard: 1.24,
  Paper: 0.022,
  Organic: 0.072,
  Electronics: 1.02
};

// One badge every 10 scans, up to 50.
const BADGES = ['Seedling', 'Sorter', 'Recycler', 'Guardian', 'Champion'];

function round(number) {
  if (number < 10) {
    return number.toFixed(1);
  }
  return String(Math.round(number));
}

// Each unlocked badge explains the impact in a different everyday unit.
// Sources: EPA Greenhouse Gas Equivalencies (2026).
function badgeFact(index, items, kg, plastic) {
  if (index === 0) return 'You kept ' + items + ' things out of the landfill.';
  if (index === 1) return 'Your ' + round(kg) + ' kg of CO₂ is like not driving a car for ' + round(kg / (0.393 / 1.609)) + ' km.';
  if (index === 2) return 'That is the CO₂ of charging a phone ' + Math.round(kg / 0.0124) + ' times.';
  if (index === 3) return 'A city tree needs ' + Math.round(kg / (60 / 365)) + ' days to soak up the CO₂ you avoided.';
  return 'Plastic never fully goes away, it breaks into microplastics. You kept ' + plastic + ' pieces out of that.';
}

export default function Profile() {
  const user = getUser();
  const [scans, setScans] = useState([]);
  const [selectedBadge, setSelectedBadge] = useState(-1);

  // Account form
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [city, setCity] = useState(user ? user.city : 'gdl');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(function () {
    api('/scans')
      .then(function (data) {
        setScans(data);
        // The newest badge speaks first.
        setSelectedBadge(Math.min(Math.floor(data.length / 10), BADGES.length) - 1);
      })
      .catch(function (err) {
        setMessage(err.message);
      });
  }, []);

  async function saveAccount(event) {
    event.preventDefault();
    setMessage('');
    const changes = { name: name, email: email, city: city };
    if (newPassword) {
      changes.password = newPassword;
      changes.currentPassword = currentPassword;
    }
    try {
      const updated = await api('/users/me', 'PATCH', changes);
      saveSession(null, updated);
      setCurrentPassword('');
      setNewPassword('');
      setMessage('Saved.');
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function deleteHistory() {
    if (!confirm('Delete your history, your streak and your badges? This cannot be undone.')) {
      return;
    }
    try {
      await api('/scans', 'DELETE');
      setScans([]);
      setSelectedBadge(-1);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function deleteAccount() {
    if (!confirm('Delete your account and everything you scanned? This cannot be undone.')) {
      return;
    }
    try {
      await api('/users/me', 'DELETE');
      logout();
    } catch (err) {
      setMessage(err.message);
    }
  }

  // Totals for the impact tile.
  let kg = 0;
  let plastic = 0;
  for (const scan of scans) {
    kg = kg + (KG_PER_ITEM[scan.category] || 0);
    if (scan.category === 'PET') {
      plastic = plastic + 1;
    }
  }
  const unlocked = Math.min(Math.floor(scans.length / 10), BADGES.length);

  // The bar fills from one badge to the next.
  let inBadge = scans.length % 10;
  let nextText = (10 - inBadge) + ' scans to ' + (unlocked > 0 ? 'your next badge' : 'your first badge');
  if (unlocked === BADGES.length) {
    inBadge = 10;
    nextText = 'Every badge unlocked. Thank you.';
  }

  return (
    <AppLayout current="profile">
      <div className="row g-3 g-lg-4 align-items-stretch">

        <div className="col-12 col-lg-4">
          <div className="w-tile w-tile--dark">
            <h1>{user ? user.name : 'Profile'}</h1>
            <div className="w-tile__foot">
              <span className="w-streak__count">{scans.length}</span>
              <p className="w-profile__caption">things you have scanned</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="w-tile">
            <div className="w-tile__head"><Icon name="leaf" large /><h2>Your impact</h2></div>
            <p className="w-impact"><b>{kg === 0 ? '0' : round(kg)}</b> kg of CO<sub>2</sub> avoided</p>
            <div className="w-meter w-meter--light" role="progressbar" aria-labelledby="badge-next"
              aria-valuemin="0" aria-valuemax="10" aria-valuenow={inBadge}>
              <div className="w-meter__fill" style={{ width: (inBadge * 10) + '%' }}></div>
            </div>
            <p className="w-impact__next" id="badge-next">{nextText}</p>

            {selectedBadge >= 0 && (
              <p className="w-badge-tip" aria-live="polite" style={{ '--arrow-x': ((selectedBadge + 0.5) / BADGES.length * 100) + '%' }}>
                {BADGES[selectedBadge]}: {badgeFact(selectedBadge, scans.length, kg, plastic)}
              </p>
            )}

            <ol className="w-badges" aria-label="Badges">
              {BADGES.map(function (badge, index) {
                if (index < unlocked) {
                  return (
                    <li key={badge} style={{ '--i': index }}>
                      <button className="w-badge w-badge--on" type="button" aria-pressed={index === selectedBadge}
                        onClick={function () { setSelectedBadge(index); }}>
                        <span className="w-badge__disc"><Icon name="award" /></span>{badge}
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={badge} style={{ '--i': index }}>
                    <span className="w-badge">
                      <span className="w-badge__disc"><Icon name="lock" /></span>{(index + 1) * 10} scans
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="w-badges__source">Estimates from the US EPA WARM model: recycling instead of landfill.</p>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <details className="w-tile w-fold">
            <summary className="w-tile__head"><Icon name="user" large /><h2>Your account</h2><svg className="w-i w-fold__chevron" aria-hidden="true" focusable="false"><use href="#i-chevron" /></svg></summary>
            <form onSubmit={saveAccount}>
              <label className="w-sr" htmlFor="name">Name</label>
              <input className="w-input" id="name" placeholder="Name" required
                value={name} onChange={function (e) { setName(e.target.value); }} />
              <label className="w-sr" htmlFor="email">Email</label>
              <input className="w-input" id="email" type="email" placeholder="Email" required
                value={email} onChange={function (e) { setEmail(e.target.value); }} />
              <label className="w-sr" htmlFor="city">Your city</label>
              <select className="w-select" id="city" value={city} onChange={function (e) { setCity(e.target.value); }}>
                <option value="gdl">Guadalajara</option>
                <option value="zap">Zapopan</option>
              </select>
              <p style={{ marginTop: 16 }}>To change your password, write the current one and the new one.</p>
              <label className="w-sr" htmlFor="current-password">Current password</label>
              <input className="w-input" id="current-password" type="password" placeholder="Current password" autoComplete="current-password"
                value={currentPassword} onChange={function (e) { setCurrentPassword(e.target.value); }} />
              <label className="w-sr" htmlFor="new-password">New password</label>
              <input className="w-input" id="new-password" type="password" placeholder="New password" autoComplete="new-password" minLength="8"
                value={newPassword} onChange={function (e) { setNewPassword(e.target.value); }} />
              <button className="w-btn w-btn--small" type="submit"><Icon name="check" />Save</button>
            </form>
          </details>
        </div>

        <div className="col-12 col-md-6">
          <details className="w-tile w-fold">
            <summary className="w-tile__head"><Icon name="trash" large /><h2>Start over</h2><svg className="w-i w-fold__chevron" aria-hidden="true" focusable="false"><use href="#i-chevron" /></svg></summary>
            <p>Wipes your list, your streak and your badges. This cannot be undone.</p>
            <div className="w-btn-row">
              <button className="w-btn w-btn--soft w-btn--small" type="button" onClick={deleteHistory}><Icon name="trash" />Delete my history</button>
              <button className="w-btn w-btn--soft w-btn--small" type="button" onClick={deleteAccount}><Icon name="trash" />Delete my account</button>
            </div>
          </details>
        </div>

        <div className="col-12 col-md-6">
          <details className="w-tile w-fold">
            <summary className="w-tile__head"><Icon name="info" large /><h2>About</h2><svg className="w-i w-fold__chevron" aria-hidden="true" focusable="false"><use href="#i-chevron" /></svg></summary>
            <p>Wasted, beta.<br />Web Development, UP Guadalajara.</p>
            <button className="w-btn w-btn--soft w-btn--small" type="button" onClick={logout}><Icon name="arrow" />Log out</button>
          </details>
        </div>

        {message && (
          <div className="col-12">
            <p className="w-error" role="alert">{message}</p>
          </div>
        )}

        <div className="col-12">
          <div className="w-note"><Icon name="shield" /><p>We save what you scanned and where. We never save your pictures.</p></div>
        </div>

      </div>
    </AppLayout>
  );
}
