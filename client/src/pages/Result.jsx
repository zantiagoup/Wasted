import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import Icon from '../components/Icon.jsx';
import { api, CATEGORIES } from '../api.js';

// Shows one saved scan: what it is, how to get it ready and the closest drop-off point.
// "No" lets the user correct the category, which is saved with PATCH /api/scans/:id.
export default function Result() {
  const { id } = useParams();
  const [scan, setScan] = useState(null);
  const [error, setError] = useState('');
  const [point, setPoint] = useState(null);
  const [pointMessage, setPointMessage] = useState('Looking for the closest point…');
  const [correcting, setCorrecting] = useState(false);
  const [newCategory, setNewCategory] = useState('');

  // Load the scan from our server.
  useEffect(function () {
    api('/scans/' + id)
      .then(function (data) {
        setScan(data);
        setNewCategory(data.category);
      })
      .catch(function (err) {
        setError(err.message);
      });
  }, [id]);

  // When we know the category, ask the browser for the location and our server for the closest point.
  // It runs again after a correction, because the category changed.
  useEffect(function () {
    if (!scan) {
      return;
    }
    setPoint(null);
    setPointMessage('Looking for the closest point…');

    navigator.geolocation.getCurrentPosition(
      async function (position) {
        try {
          const data = await api('/points?category=' + scan.category +
            '&lat=' + position.coords.latitude + '&lng=' + position.coords.longitude);
          setPoint(data);
        } catch (err) {
          setPointMessage(err.message);
        }
      },
      function () {
        setPointMessage('Turn on your location to see the closest point.');
      }
    );
  }, [scan]);

  async function saveCorrection(event) {
    event.preventDefault();
    try {
      const updated = await api('/scans/' + id, 'PATCH', { category: newCategory });
      setScan(updated);
      setCorrecting(false);
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) {
    return (
      <AppLayout>
        <div className="w-tile">
          <h1>{error}</h1>
          <p><Link to="/history">Back to your history</Link></p>
        </div>
      </AppLayout>
    );
  }

  if (!scan) {
    return <AppLayout><p>Loading…</p></AppLayout>;
  }

  let mapsLink = 'https://www.google.com/maps';
  let wazeLink = 'https://waze.com/ul';
  if (point) {
    mapsLink = 'https://www.google.com/maps/dir/?api=1&destination=' + point.lat + ',' + point.lng;
    wazeLink = 'https://waze.com/ul?ll=' + point.lat + ',' + point.lng + '&navigate=yes';
  }

  return (
    <AppLayout>
      <div className="row g-3 g-lg-4">

        <div className="col-12 col-lg-7">
          <div className="w-stack">

            <div className="w-tile w-tile--dark">
              <span className="w-chip">{scan.category}</span>
              <h1 className="w-result__title">{scan.name}</h1>
              <p className="w-meter__label" id="confidence">We are {scan.confidence}% sure</p>
              <div className="w-meter" role="img" aria-labelledby="confidence">
                <div className="w-meter__fill" style={{ width: scan.confidence + '%' }}></div>
              </div>
            </div>

            {/* Below 70% we still say what we think it is, but warn the user. */}
            {scan.confidence < 70 && !scan.corrected && (
              <div className="w-note"><Icon name="info" /><p>We are not sure about this one. Check it, or try another photo with better light.</p></div>
            )}

            <div className="w-tile w-grow">
              <div className="w-tile__head"><Icon name="route" large /><h2>Where to take it</h2></div>
              <div className="w-point">
                <span className="w-point__distance">{point ? point.distance.toFixed(1) + ' km' : '–'}</span>
                <div>
                  <p className="w-point__name">{point ? point.name : pointMessage}</p>
                  <p className="w-point__address">{point ? point.address : ''}</p>
                </div>
              </div>
              <div className="w-tile__foot">
                <div className="w-btn-row">
                  <a className="w-btn w-btn--soft w-btn--small" href={mapsLink} rel="noopener"><Icon name="route" />Google Maps</a>
                  <a className="w-btn w-btn--soft w-btn--small" href={wazeLink} rel="noopener"><Icon name="route" />Waze</a>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="w-stack">

            <div className="w-tile">
              <div className="w-tile__head"><Icon name="cube" large /><h2>What it is</h2></div>
              <p className="w-result__description">{scan.description}</p>
            </div>

            <div className="w-tile w-grow">
              <div className="w-tile__head"><Icon name="droplet" large /><h2>Get it ready</h2></div>
              <ul className="w-prep">
                {scan.steps.map(function (step, index) {
                  return <li key={index}><Icon name="check" />{step}</li>;
                })}
              </ul>
            </div>

            <div className="w-tile">
              <div className="w-tile__head"><Icon name="check" large /><h2>Did we get it right?</h2></div>
              <p>Tell us when we get it wrong.</p>
              <div className="w-tile__foot">
                <div className="w-btn-row">
                  <Link className="w-btn w-btn--small" to="/history"><Icon name="check" />Yes</Link>
                  <button className="w-btn w-btn--soft w-btn--small" type="button" onClick={function () { setCorrecting(true); }}>
                    <Icon name="close" />No
                  </button>
                </div>
                {correcting && (
                  <form onSubmit={saveCorrection} style={{ marginTop: 16 }}>
                    <label className="w-sr" htmlFor="correct-category">What is it then?</label>
                    <select className="w-select" id="correct-category" value={newCategory}
                      onChange={function (e) { setNewCategory(e.target.value); }}>
                      {CATEGORIES.map(function (category) {
                        return <option key={category}>{category}</option>;
                      })}
                    </select>
                    <button className="w-btn w-btn--small" type="submit" style={{ marginTop: 12 }}>Save</button>
                  </form>
                )}
              </div>
            </div>

            <div className="w-note"><Icon name="info" /><p>Places come from the SEMADET list of authorised sites. Some only take large amounts.</p></div>

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
