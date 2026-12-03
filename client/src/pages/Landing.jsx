import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

// Landing for computers, laid out like a product page: a bar with one action, a hero,
// two feature tiles, one statement, the way in and a footer.
export default function Landing() {
  // If the user is already logged in, "Get the app" goes straight to Scan.
  let appLink = '/register';
  if (localStorage.getItem('token')) {
    appLink = '/scan';
  }

  useEffect(function () {
    document.body.className = 'w-bare l-page';
    return function () {
      document.body.className = '';
    };
  }, []);

  return (
    <>
      <a className="w-skip" href="#main">Skip to content</a>

      <header className="l-nav">
        <div className="l-nav__inner">
          <a className="l-nav__brand" href="#main"><img src="/Wasted_Icon.svg" alt="" width="20" height="22" />Wasted</a>
          <Link className="w-btn w-btn--small" to={appLink}>Get the app</Link>
        </div>
      </header>

      <main id="main">
        <section className="l-hero">
          <h1 className="l-hero__title">Know where<br />your trash goes.</h1>
          <p className="l-lead">Snap what you are about to throw away. We tell you what it is made of and the closest place in Guadalajara that takes it.</p>
          <div className="l-actions">
            <Link className="w-btn" to={appLink}>Get the app <Icon name="arrow" /></Link>
            <a className="l-link" href="#how">See how it works</a>
          </div>
          <figure className="l-shot l-shot--hero">
            <div className="l-phone"><div className="l-phone__screen"><img src="/img/landing-scan.jpg" alt="The Scan screen: a camera viewfinder, the Gallery and Type it buttons, and the three steps." width="780" height="1688" /></div></div>
          </figure>
        </section>

        <section className="l-pair" aria-label="What you get">
          <article className="l-tile l-reveal">
            <h2>Bottle, can or box?<br />We sort it.</h2>
            <p>Its material, how to get it ready, and the nearest drop-off point with the route.</p>
            <figure className="l-shot l-shot--tile">
              <div className="l-phone"><div className="l-phone__screen"><img src="/img/landing-result.jpg" alt="The Result screen: a water bottle, PET, 92% sure, and the closest drop-off point 0.8 km away." width="780" height="1688" loading="lazy" /></div></div>
            </figure>
          </article>
          <article className="l-tile l-reveal">
            <h2>Less in<br />the landfill.</h2>
            <p>Every item you sort right adds up in kg of CO<sub>2</sub> avoided. A new badge every ten.</p>
            <figure className="l-shot l-shot--tile">
              <div className="l-phone"><div className="l-phone__screen"><img src="/img/landing-profile.jpg" alt="The Profile screen: 24 things scanned, 4.6 kg of CO2 avoided and two badges unlocked." width="780" height="1688" loading="lazy" /></div></div>
            </figure>
          </article>
        </section>

        <section className="l-statement l-reveal">
          <svg className="w-i l-statement__icon" aria-hidden="true" focusable="false"><use href="#i-shield" /></svg>
          <div>
            <h2>Only authorised drop-off points.</h2>
            <p>Every place comes from SEMADET's register of 524 collection and recycling sites in Jalisco. No guessing.</p>
          </div>
        </section>

        <section className="l-steps l-reveal" id="how" aria-labelledby="steps-title">
          <h2 id="steps-title">How it works.</h2>
          <ol>
            <li className="l-step">
              <svg className="w-i l-step__icon" aria-hidden="true" focusable="false"><use href="#i-camera" /></svg>
              <p><b>Take a photo</b> of whatever you are about to throw away.</p>
            </li>
            <li className="l-step">
              <svg className="w-i l-step__icon" aria-hidden="true" focusable="false"><use href="#i-scan" /></svg>
              <p><b>We check</b> what it is made of and how to get it ready.</p>
            </li>
            <li className="l-step">
              <svg className="w-i l-step__icon" aria-hidden="true" focusable="false"><use href="#i-pin" /></svg>
              <p><b>We show you</b> the closest authorised place that takes it.</p>
            </li>
            <li className="l-step">
              <svg className="w-i l-step__icon" aria-hidden="true" focusable="false"><use href="#i-gift" /></svg>
              <p><b>Confirm and earn</b> a new badge every ten items.</p>
            </li>
          </ol>
        </section>

        <section className="l-get" id="get">
          <h2 className="l-get__title">Throw it right.</h2>
          <p className="l-lead">Wasted runs in your phone's browser. Nothing to install, and we never keep your photos.</p>
          <Link className="w-btn" to={appLink}>Get the app <Icon name="arrow" /></Link>
          <p className="l-get__hint">On a computer? Open this page on your phone.</p>
        </section>
      </main>

      <footer className="l-foot">
        <div className="l-foot__inner">
          <div className="l-foot__cols">
            <div>
              <h2>Wasted</h2>
              <ul>
                <li><Link to={appLink}>Open the app</Link></li>
                <li><a href="#how">How it works</a></li>
              </ul>
            </div>
            <div>
              <h2>Sources</h2>
              <ul>
                <li><a href="https://mapa.jalisco.gob.mx/">SEMADET drop-off points</a></li>
                <li><a href="https://www.epa.gov/warm">US EPA WARM model</a></li>
              </ul>
            </div>
            <div>
              <h2>Made by</h2>
              <ul>
                <li>Andres Garcia Gonzalez</li>
                <li>Zantiago Vargas Beltran</li>
                <li>Pedro Chucuan Gerardo</li>
              </ul>
            </div>
          </div>
          <p className="l-foot__fine">Final project for Web Development, Universidad Panamericana Guadalajara. Drop-off points come from SEMADET's register of authorised sites in Jalisco. CO<sub>2</sub> figures are estimates from the US EPA WARM model, recycling instead of landfill.</p>
        </div>
      </footer>
    </>
  );
}
