import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import Icon from '../components/Icon.jsx';
import { api } from '../api.js';

// History screen: every scan of the logged-in user as a card (GET /api/scans), plus the streak.
// Each card opens its Result or deletes it (DELETE /api/scans/:id).

// Counts the days in a row with at least one scan. If nothing was scanned today yet,
// the streak is still alive, so we start counting from yesterday.
function countStreak(scans) {
  const days = [];
  for (const scan of scans) {
    days.push(new Date(scan.createdAt).toDateString());
  }

  let streak = 0;
  const day = new Date();
  if (!days.includes(day.toDateString())) {
    day.setDate(day.getDate() - 1);
  }
  while (days.includes(day.toDateString())) {
    streak = streak + 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

// Every scanned item, newest first, plus the streak. Each item can be opened or deleted.
export default function History() {
  const [scans, setScans] = useState(null);
  const [error, setError] = useState('');

  useEffect(function () {
    api('/scans')
      .then(setScans)
      .catch(function (err) {
        setError(err.message);
      });
  }, []);

  async function deleteScan(scan) {
    if (!confirm('Delete "' + scan.name + '" from your history?')) {
      return;
    }
    try {
      await api('/scans/' + scan._id, 'DELETE');
      // Keep every scan except the one we just deleted.
      const rest = [];
      for (const item of scans) {
        if (item._id !== scan._id) {
          rest.push(item);
        }
      }
      setScans(rest);
    } catch (err) {
      setError(err.message);
    }
  }

  let streak = 0;
  if (scans) {
    streak = countStreak(scans);
  }

  return (
    <AppLayout current="history">
      <div className="row g-3 g-lg-4 align-items-stretch">
        <div className="col-12">
          <div className="w-tile w-tile--dark">
            <h1>History</h1>
            <div className="w-tile__foot">
              <div className="w-streak">
                <Icon name="flame" large />
                <span className="w-streak__count">{streak}</span>
                <span className="w-streak__unit">days in a row</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && <p className="w-error" role="alert">{error}</p>}
      {!scans && !error && <p>Loading…</p>}
      {scans && scans.length === 0 && <p>Nothing scanned yet.</p>}

      {scans && (
        <ul className="row g-3 g-lg-4 align-items-stretch w-history-list">
          {scans.map(function (scan, index) {
            return (
              <li className="col-12 col-md-6 col-xl-4" key={scan._id} style={{ '--i': index }}>
                <div className="w-item">
                  <Link className="w-item__link" to={'/result/' + scan._id}>
                    <span className="w-thumb">
                      <svg aria-hidden="true" focusable="false"><use href={'#cat-' + scan.category.toLowerCase()} /></svg>
                    </span>
                    <span>
                      <span className="w-item__name">{scan.name}</span>
                      <span className="w-item__meta">{scan.category} · {new Date(scan.createdAt).toDateString()}</span>
                    </span>
                  </Link>
                  <button className="w-btn w-btn--soft w-btn--icon" type="button" aria-label={'Delete ' + scan.name}
                    onClick={function () { deleteScan(scan); }}>
                    <Icon name="trash" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AppLayout>
  );
}
