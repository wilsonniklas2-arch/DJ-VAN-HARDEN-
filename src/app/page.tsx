const soundCloudProfile =
  "https://soundcloud.com/user-935234407";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="DJ VAN HARDEN home">
          <span>VH</span>
          <span className="wordmark-caption">UNDERGROUND DNA</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#sound">SOUND</a>
          <a href="#artist">ARTIST</a>
          <a href="#booking">BOOKING</a>
        </nav>
        <a className="header-link" href={soundCloudProfile} target="_blank" rel="noreferrer">
          SOUNDCloud ↗
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <p className="eyebrow"><span /> INDEPENDENT ARTIST PLATFORM</p>
        <div className="hero-title-wrap">
          <p className="hero-kicker">THE SOUND. THE ENERGY. THE UNDERGROUND.</p>
          <h1>VAN<span>HARDEN</span></h1>
          <div className="hero-rule"><span /></div>
          <p className="hero-subtitle">UNDERGROUND <strong>DNA</strong></p>
        </div>
        <div className="hero-bottom">
          <p>NO COMPROMISE.<br />JUST THE SOUND.</p>
          <a className="primary-link" href={soundCloudProfile} target="_blank" rel="noreferrer">
            LISTEN ON SOUNDCLOUD <span>↗</span>
          </a>
          <span className="hero-index">01 / ARTIST</span>
        </div>
      </section>

      <section className="intro-section" id="artist">
        <p className="section-index">01 — THE ARTIST</p>
        <div>
          <p className="section-overline">UNDERGROUND DNA</p>
          <h2>A SOUND<br /><em>WITHOUT</em> LIMITS.</h2>
          <p className="placeholder-copy">
            Artist biography and musical identity will be added with the artist’s
            confirmed information. No details are invented for this preview.
          </p>
        </div>
      </section>

      <section className="sound-section" id="sound">
        <div>
          <p className="section-index">02 — THE SOUND</p>
          <h2>FEEL THE<br /><em>FREQUENCY.</em></h2>
        </div>
        <a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">
          OPEN SOUNDCLOUD <span>↗</span>
        </a>
      </section>

      <section className="booking-section" id="booking">
        <p className="section-index">03 — BOOKINGS</p>
        <h2>LET’S MAKE<br /><em>IT LOUD.</em></h2>
        <p>Booking enquiries and event information will be available here soon.</p>
        <span className="coming-soon">BOOKING SYSTEM — IN DEVELOPMENT</span>
      </section>

      <footer className="site-footer">
        <span>DJ VAN HARDEN</span>
        <span>UNDERGROUND DNA</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
