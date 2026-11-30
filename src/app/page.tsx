"use client";

import Image from "next/image";
import { useState } from "react";

const soundCloudProfile = "https://soundcloud.com/user-935234407";

function EntryScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="entry-screen" aria-label="DJ Van Harden — Underground DNA">
      <Image
        className="entry-poster"
        src="/images/21655BF7-ED93-4F52-9D9F-4E468045549E.png"
        alt="DJ Van Harden — Underground DNA artwork"
        fill
        priority
        sizes="100vw"
      />
      <button className="entry-enter" type="button" onClick={onEnter} aria-label="Enter the DJ Van Harden website">
        ENTER THE WEBSITE <span aria-hidden="true">↗</span>
      </button>
    </main>
  );
}

function MainWebsite({ onReturn }: { onReturn: () => void }) {
  return (
    <main className="main-site">
      <header className="site-header">
        <div className="header-brand-group">
          <button className="brand brand-return" type="button" onClick={onReturn} aria-label="Zurück zur Startseite">
            <Image src="/van-harden-logo.svg" alt="DJ Van Harden" width={190} height={58} priority />
          </button>
          <a className="header-sound" href={soundCloudProfile} target="_blank" rel="noreferrer" aria-label="DJ Van Harden auf SoundCloud öffnen">
            <span className="soundcloud-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span>SOUNDCLOUD</span><svg className="header-sound-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" /></svg>
          </a>
        </div>
        <nav aria-label="Main navigation">
          <button type="button" className="intro-nav" onClick={onReturn}>INTRO</button><a href="#artist">ARTIST</a><a href="#sound">SOUND</a><a href="#booking">BOOKING</a>
        </nav>
      </header>

      <section className="main-hero" id="home">
        <div className="main-hero-image">
          <Image src="/images/21655BF7-ED93-4F52-9D9F-4E468045549E.png" alt="DJ Van Harden Underground DNA portrait artwork" fill priority sizes="100vw" />
        </div>
        <div className="main-hero-shade" />
        <div className="hero-top"><span>INDEPENDENT ELECTRONIC MUSIC</span><span>UNDERGROUND DNA / 01</span></div>
        <div className="hero-copy">
          <p className="hero-overline"><i /> THE SOUND. THE ENERGY. THE UNDERGROUND.</p>
          <h1>DJ VAN<br /><em>HARDEN</em></h1>
          <div className="hero-rule"><span>NO COMPROMISE. JUST THE SOUND.</span><span>VH<span className="registered">®</span></span></div>
          <a className="hero-cta" href="#sound">EXPLORE THE SOUND <b>↓</b></a>
        </div>
        <div className="hero-foot"><span>01 — THE ARTIST</span><span>BUILT FOR THE NIGHT</span></div>
      </section>

      <section className="content-section artist-section" id="artist">
        <div className="section-head"><span>01</span><span>THE ARTIST</span><i /></div>
        <div className="section-layout">
          <p className="section-index">A / IDENTITY</p>
          <div className="section-main">
            <p className="red-label">UNDERGROUND DNA</p>
            <h2>BUILT FOR<br /><em>THE NIGHT.</em></h2>
            <p className="section-copy">Independent electronic music. A distinct sound and an uncompromising underground mindset.</p>
          </div>
        </div>
      </section>

      <section className="content-section sound-section" id="sound">
        <div className="section-head"><span>02</span><span>THE SOUND</span><i /></div>
        <div className="section-layout">
          <p className="section-index">B / LISTEN</p>
          <div className="section-main">
            <p className="red-label">NO DISTRACTIONS. JUST MUSIC.</p>
            <h2>FEEL THE<br /><em>FREQUENCY.</em></h2>
            <p className="section-copy">A direct listening experience. The independent VAN HARDEN player is being prepared — separate from SoundCloud.</p>
            <div className="sound-experience">
              <div className="sound-atmosphere" aria-hidden="true"><span className="laser laser-one" /><span className="laser laser-two" /><span className="club-beam beam-one" /><span className="club-beam beam-two" /><span className="atmosphere-grid" /></div>
              <div className="sound-player" aria-label="DJ Van Harden independent music player">
                <div className="player-topline"><span>VH / AUDIO SYSTEM</span><span>01 — INDEPENDENT PLAYER</span></div>
                <div className="sound-player-brand">
                  <Image src="/van-harden-player-logo.svg" alt="DJ Van Harden — Underground DNA" width={720} height={216} />
                </div>
                <div className="player-session"><span className="sound-player-kicker">THE UNDERGROUND SESSION</span><span className="player-live"><i /> SYSTEM STANDBY</span></div>
                <div className="player-track">
                  <div className="player-track-copy"><strong>DJ VAN HARDEN</strong><span>INDEPENDENT AUDIO PLAYER</span></div>
                  <div className="player-equalizer" aria-hidden="true">{[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map((bar) => <i key={bar} />)}</div>
                </div>
                <div className="sound-player-trackline"><i /></div>
                <div className="player-bottomline"><span>TRACK FILE PENDING</span><span>MANUAL PLAY ONLY</span></div>
              </div>
              <p className="sound-player-note">NO COMPROMISE. JUST THE SOUND.</p>
            </div>
            <a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD PROFILE <b>↗</b></a>
          </div>
        </div>
        <div className="sound-stripe"><span>VH</span><i /><span>UNDERGROUND DNA</span><a href={soundCloudProfile} target="_blank" rel="noreferrer">OPEN PROFILE ↗</a></div>
      </section>

      <section className="content-section booking-section" id="booking">
        <div className="section-head"><span>03</span><span>BOOKING</span><i /></div>
        <div className="section-layout">
          <p className="section-index">C / CONTACT</p>
          <div className="section-main">
            <p className="red-label">BRING THE SOUND TO YOUR FLOOR</p>
            <h2>MAKE IT<br /><em>LOUD.</em></h2>
            <p className="section-copy">For booking enquiries and collaboration requests, contact the artist via the official profile.</p>
            <a className="outline-link" href={soundCloudProfile} target="_blank" rel="noreferrer">BOOKING ENQUIRIES <b>↗</b></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">DJ VAN HARDEN</a>
        <span>NO COMPROMISE. JUST THE SOUND.</span>
        <a href={soundCloudProfile} target="_blank" rel="noreferrer">SOUNDCLOUD ↗</a>
        <span>© 2026 VAN HARDEN</span>
      </footer>
    </main>
  );
}

export default function HomePage() {
  const [entered, setEntered] = useState(false);
  return entered ? <MainWebsite onReturn={() => setEntered(false)} /> : <EntryScreen onEnter={() => setEntered(true)} />;
}