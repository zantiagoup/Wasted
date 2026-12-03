import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { getUser, CITY_NAMES } from '../api.js';

// Top bar and bottom navigation shared by Scan, Result, History and Profile.
// On Scan the round button is the shutter, so that screen passes onShutter.
export default function AppLayout({ current, onShutter, children }) {
  const user = getUser();
  let city = 'Guadalajara';
  if (user && CITY_NAMES[user.city]) {
    city = CITY_NAMES[user.city];
  }

  return (
    <>
      <a className="w-skip" href="#main">Skip to content</a>

      <div className="container">
        <header className="w-topbar">
          <img className="w-topbar__mark" src="/Wasted_Icon.svg" alt="Wasted" />
          <span className="w-topbar__place"><Icon name="pin" />{city}</span>
        </header>

        <main id="main" className="w-main">
          {children}
        </main>
      </div>

      <nav className="w-nav" aria-label="Main">
        <ul className="w-nav__pill">
          <li>
            <Link className="w-nav__item" to="/profile" aria-label="Profile" aria-current={current === 'profile' ? 'page' : undefined}>
              <Icon name="user" />
              <span aria-hidden="true">Profile</span>
            </Link>
          </li>
          <li>
            <Link className="w-nav__item" to="/history" aria-label="History" aria-current={current === 'history' ? 'page' : undefined}>
              <Icon name="history" />
              <span aria-hidden="true">History</span>
            </Link>
          </li>
        </ul>

        {onShutter ? (
          <button className="w-nav__fab w-nav__fab--active" type="button" aria-label="Take photo" onClick={onShutter}>
            <Icon name="camera" />
          </button>
        ) : (
          <Link className="w-nav__fab" to="/scan" aria-label="Scan">
            <Icon name="camera" />
          </Link>
        )}
      </nav>
    </>
  );
}
